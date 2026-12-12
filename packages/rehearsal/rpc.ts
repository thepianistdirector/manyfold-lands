import { invoke, operations } from "./operations.js";

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function nonempty(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function validHello(params: unknown) {
  return record(params) && nonempty(params.protocolVersion) && record(params.capabilities) &&
    record(params.clientInfo) && nonempty(params.clientInfo.name) && nonempty(params.clientInfo.version);
}

// MCP stdio subset. Each process negotiates its own session and holds no game data.
export function rpc() {
  let phase: "new" | "starting" | "ready" = "new";
  return (message: unknown) => {
    const req = message as { jsonrpc?: unknown; method?: unknown; id?: unknown;
      params?: { protocolVersion?: unknown; name?: unknown; arguments?: unknown } };
    const id = typeof req?.id === "string" || typeof req?.id === "number" ? req.id : null;
    const fail = (code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });
    const ok = (result: object) => ({ jsonrpc: "2.0", id, result });
    if (!record(message) || req?.jsonrpc !== "2.0" || typeof req.method !== "string" ||
        "result" in message || "error" in message) return fail(-32600,"Invalid request");
    if (req.id === undefined) {
      if (req.method === "notifications/initialized" && phase === "starting" &&
          (req.params === undefined || record(req.params))) phase = "ready";
      return;
    }
    if (id === null || (typeof id === "number" && !Number.isSafeInteger(id))) return fail(-32600,"Invalid id");
    if (req.method === "ping") return ok({});
    if (req.method === "initialize" && phase === "new") {
      if (!validHello(req.params)) return fail(-32602, "Invalid initialization parameters");
      const supported = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
      phase = "starting";
      return ok({
        protocolVersion: supported.find(v => v === req.params?.protocolVersion) ?? supported[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "manyfold-lands-river", version: "0.1.0" }
      });
    }
    if (phase !== "ready") return fail(-32002, "Initialize first");
    if (req.method === "tools/list") return ok({ tools: operations });
    if (req.method !== "tools/call") return fail(-32601, "Method not found");
    const name = req.params?.name;
    if (typeof name !== "string" || !operations.some(t => t.name === name)) {
      return fail(-32602, "Unknown tool");
    }
    try {
      const output = invoke(name, req.params?.arguments);
      return ok({ content: [{ type: "text", text: JSON.stringify(output) }] });
    } catch (e) {
      return ok({ isError: true, content: [{ type: "text", text: (e as Error).message }] });
    }
  };
}

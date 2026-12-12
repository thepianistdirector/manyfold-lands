import type { IncomingMessage, ServerResponse } from "node:http";
import { invoke, operations } from "./operations.js";

export async function api(req: IncomingMessage, res: ServerResponse, origin: string) {
  function send(status: number, value: unknown) {
    res.writeHead(status, { "Content-Type":"application/json", "Cache-Control":"no-store" });
    res.end(JSON.stringify(value));
  }
  if (req.headers.origin && req.headers.origin !== origin) return send(403, { error: "Origin refused." });
  if (req.url === "/api/river" && req.method === "GET") return send(200, operations);
  if (req.method !== "POST") return send(405, { error: "POST JSON arguments." });
  const name = req.url?.slice("/api/river/".length);
  if (!name || !operations.some(t=>t.name===name)) return send(404, { error: "Unknown operation." });
  if (req.headers["content-type"]?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return send(415, { error: "Expected application/json." });
  }
  try {
    let input = "";
    for await (const part of req.setEncoding("utf8")) {
      input += part;
      if (Buffer.byteLength(input) > 65536) return send(413, { error: "Maximum 64 KiB." });
    }
    send(200, invoke(name, JSON.parse(input)));
  } catch (e) {
    send(400, { error: e instanceof SyntaxError ? "Invalid JSON." : (e as Error).message });
  }
}

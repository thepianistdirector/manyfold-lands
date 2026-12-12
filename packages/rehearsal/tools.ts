import { createInterface } from "node:readline";
import { invoke, operations } from "./operations.js";
import { rpc } from "./rpc.js";

const mode = process.argv[2];
const write = (value: unknown) => process.stdout.write(JSON.stringify(value) + "\n");
const limit = 65536;

if (mode === "--mcp") {
  const respond = rpc();
  for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
    try {
      if (Buffer.byteLength(line) > limit) throw Error();
      if (!line.trim()) continue;
      const reply = respond(JSON.parse(line));
      if (reply) write(reply);
    } catch {
      write({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON frame" } });
    }
  }
} else if (!mode || mode === "--list") {
  write(operations);
} else {
  try {
    let input = "";
    for await (const part of process.stdin.setEncoding("utf8")) {
      input += part;
      if (Buffer.byteLength(input) > limit) throw Error("Input exceeds 64 KiB.");
    }
    write(invoke(mode, JSON.parse(input)));
  } catch (e) {
    process.stderr.write((e instanceof SyntaxError ? "Invalid JSON input." : (e as Error).message) + "\n");
    process.exitCode = 1;
  }
}

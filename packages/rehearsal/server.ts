import { api } from "./api.js";
import { publicRecord } from "../sim/src/archive.js";
import { council } from "./council.js";
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { WebSocketServer, WebSocket } from "ws";
import { decode, save } from "./journal.js";
import { begin, jobs, play } from "./river.js";

const port = Number(process.env.PORT ?? 3000);
const origin = process.env.PREVIEW_ORIGIN ?? "http://127.0.0.1:" + port;
const late = process.argv.includes("--council");
const file = process.env.SHIFT_FILE ?? (late ? "council-v1.json" : "shift-v1.json");
if (!existsSync(file) && existsSync(file + ".previous")) {
  throw Error("Missing primary save. Recover to a new file before continuing.");
}
let shift = existsSync(file) ? decode(readFileSync(file, "utf8")) : late ? council() : begin();
const page = readFileSync("dist/town.html");
const server = createServer((req, res) => {
  if (req.url === "/api/river" || req.url?.startsWith("/api/river/")) return void api(req, res, origin);
  if (req.url !== "/") return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(page);
});
const room = new WebSocketServer({ server, maxPayload: 1024, path: "/",
  verifyClient: (info: { origin: string }) => info.origin === origin });
function view() {
  const { world, need, last, spans, priority, log } = shift;
  return JSON.stringify({ jobs, need, last, spans, priority, partial: shift.partial, crossing: shift.crossing, revision: log.length,
    archive: shift.crossing && publicRecord(shift.crossing),
    cart: world.players.cart!.stock, yard: world.depots.westYard.stock,
    shop: world.depots.workshop.stock, bank: world.depots.bridgehead.stock });
}
room.on("connection", socket => {
  const refuse = (error: string) => socket.send(JSON.stringify({ error }));
  socket.send(view());
  socket.on("message", data => {
    let msg;
    try { msg = JSON.parse(data.toString()); } catch { return refuse("Unreadable action."); }
    if (typeof msg?.role !== "string" || typeof msg.action !== "string" || !Object.hasOwn(jobs, msg.role) ||
        !Object.hasOwn(jobs[msg.role as keyof typeof jobs], msg.action) ||
        (msg.role === "Successor" && shift.spans < 6)) return refuse("Choose the right job first.");
    if (msg.revision !== shift.log.length) return refuse("The load changed. Check the new counts.");
    const result = play(shift, msg.action);
    if (typeof result === "string") return refuse(result);
    try {
      save(file, shift, result);
    } catch { return refuse("Cannot save this turn. The load is unchanged."); }
    shift = result;
    const frame = view();
    for (const peer of room.clients) if (peer.readyState === WebSocket.OPEN) peer.send(frame);
  });
});
server.listen(port, process.env.PREVIEW_ORIGIN ? "0.0.0.0" : "127.0.0.1", () => console.log("First cart rehearsal at " + origin));

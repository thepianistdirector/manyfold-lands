import { createHash } from "node:crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { restore, type Shift } from "./river.js";

function record(shift: Shift) {
  const { seed, tick, eventCounter } = shift.world;
  const payload = { schemaVersion: 1, seed, tick, eventCounter, moves: shift.log };
  // Include the reconstructed balances so a rules change cannot silently reinterpret a save.
  const { world, spans, fitted, need, partial, priority, crossing } = shift;
  const state = [payload, world, spans, fitted, need, partial, priority, crossing];
  const digest = createHash("sha256").update(JSON.stringify(state)).digest("hex");
  return { ...payload, digest };
}

export function encode(shift: Shift) {
  return JSON.stringify(record(shift));
}

export function readPrimary(path: string): Shift {
  const data = readFileSync(path, "utf8");
  if (!data.trimStart().startsWith("[")) return decode(data);
  if (!existsSync(path + ".previous")) return decode(data, true);

  // The first upgrade may stop between renames. Only resume the checked
  // pre-move state if all three files describe that exact interruption.
  const before = decode(readFileSync(path + ".previous", "utf8"));
  const staged = decode(readFileSync(path + ".tmp", "utf8"));
  const committed = JSON.stringify(before.log);
  if (JSON.stringify(JSON.parse(data)) !== committed ||
      JSON.stringify(staged.log.slice(0, -1)) !== committed || !staged.log.length) {
    throw Error("Inconsistent legacy upgrade. Check the previous journal.");
  }
  return before;
}

export function decode(data: string, allowLegacy = false): Shift {
  const input = JSON.parse(data);
  // Older rehearsals only wrote the ordered moves. Upgrade on the next successful save.
  if (allowLegacy && Array.isArray(input)) return restore(data);
  if (input?.schemaVersion !== 1 || !Array.isArray(input.moves)) throw Error("Unknown rehearsal save.");
  const result = restore(JSON.stringify(input.moves));
  const expected = record(result);
  if (Object.keys(input).length !== Object.keys(expected).length ||
      Object.entries(expected).some(([key, value]) => key !== "moves" && input[key] !== value)) {
    throw Error("Save disagrees with replay. Check the previous move before starting another file.");
  }
  return result;
}

// One trusted host per path. No broadcast until both writes finish.
export function save(path: string, before: Shift, next: Shift) {
  writeFileSync(path + ".tmp", encode(next), { flush: true });
  writeFileSync(path + ".previous.tmp", encode(before), { flush: true });
  renameSync(path + ".previous.tmp", path + ".previous");
  renameSync(path + ".tmp", path);
}

export function recover(path: string, target: string) {
  if (path === target || existsSync(target + ".previous")) throw Error("Choose a fresh target.");
  const previous = decode(readFileSync(path + ".previous", "utf8"));
  writeFileSync(target, encode(previous), { flag: "wx", flush: true });
  return previous.log.length;
}

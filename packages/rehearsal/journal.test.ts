import { it, expect } from "vitest";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { begin, restore } from "./river.js";
import { decode, encode, save, recover } from "./journal.js";

const load = ["fit", "weave", "planks", "rope"];
const full = restore(JSON.stringify(load));

it("upgrades a mixed cart without dropping its seed or event sequence", () => {
  expect(decode(JSON.stringify(load))).toEqual(full);
  const data = JSON.parse(encode(full));
  expect(data).toMatchObject({ schemaVersion: 1, seed: 1, tick: 4, eventCounter: 4, moves: load });
  expect(decode(JSON.stringify(data))).toEqual(full);
  for (const changes of [{ schemaVersion: 2 }, { tick: 3 }, { eventCounter: 5 },
    { seed: 2 }, { moves: [...load.slice(0,3), "stone"] }, { digest: "" }, { extra: 1 }]) {
    expect(() => decode(JSON.stringify({ ...data, ...changes }))).toThrow();
  }
  expect(() => decode('["fit","fit","fit"]')).toThrow();
  expect(() => decode('{"schemaVersion":')).toThrow();
});

it("a damaged primary stays intact and recovery never overwrites a target", () => {
  const path = join(mkdtempSync(join(tmpdir(), "river-")), "save");
  const next = restore(JSON.stringify([...load, "unload"]));
  save(path, begin(), full);
  save(path, full, next);
  expect(decode(readFileSync(path, "utf8"))).toEqual(next);
  writeFileSync(path, "{");
  expect(() => recover(path, path)).toThrow();
  expect(recover(path, path + ".copy")).toBe(4);
  expect(() => recover(path, path + ".copy")).toThrow();
  const fromCopy = decode(readFileSync(path + ".copy", "utf8"));
  expect(fromCopy).toEqual(full);
  expect(restore(JSON.stringify([...fromCopy.log, "unload"]))).toEqual(next);
  expect(readFileSync(path, "utf8")).toBe("{");
  writeFileSync(path + ".previous", "[]broken");
  expect(() => recover(path, path + ".again")).toThrow();
});

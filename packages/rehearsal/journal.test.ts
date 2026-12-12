import { it, expect } from "vitest";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { begin, restore } from "./river.js";
import { readPrimary, decode, encode, save, recover } from "./journal.js";

const load = ["fit", "weave", "planks", "rope"];
const full = restore(JSON.stringify(load));

it("upgrades a mixed cart without dropping its seed or event sequence", () => {
  const path = join(mkdtempSync(join(tmpdir(),"river-")), "legacy");
  writeFileSync(path, JSON.stringify(load));
  expect(readPrimary(path)).toEqual(full);
  const data = JSON.parse(encode(full));
  expect(data).toMatchObject({ schemaVersion: 1, seed: 1, tick: 4, eventCounter: 4, moves: load });
  expect(decode(JSON.stringify(data))).toEqual(full);
  for (const changes of [{ schemaVersion: 2 }, { tick: 3 }, { eventCounter: 5 },
    { seed: 2 }, { moves: [...load.slice(0,3), "stone"] }, { digest: "" }, { extra: 1 }]) {
    expect(() => decode(JSON.stringify({ ...data, ...changes }))).toThrow();
  }
  expect(() => decode('["fit","fit","fit"]', true)).toThrow();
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

it("never treats a bare array as a previous journal", () => {
  const file = join(mkdtempSync(join(tmpdir(),"river-")), "shift");
  writeFileSync(file + ".previous", "[]");
  expect(() => recover(file, file + ".copy")).toThrow();
  expect(existsSync(file + ".copy")).toBe(false);
});

it("rejects a legacy reset after the host has created a backup", () => {
  const file = join(mkdtempSync(join(tmpdir(),"river-")), "shift");
  save(file, full, restore(JSON.stringify([...load,"unload"])));
  const backup = readFileSync(file + ".previous");
  writeFileSync(file,"[]");
  expect(() => readPrimary(file)).toThrow();
  expect(readFileSync(file + ".previous")).toEqual(backup);
});

it("resumes only the committed mixed cart if the first journal rename is interrupted", () => {
  const file = join(mkdtempSync(join(tmpdir(), "river-")), "shift");
  const next = restore(JSON.stringify([...load, "unload"]));
  // The backup reached its final name, but the new primary is still staged.
  writeFileSync(file, JSON.stringify(load));
  writeFileSync(file + ".previous", encode(full));
  writeFileSync(file + ".tmp", encode(next));
  expect(readPrimary(file)).toEqual(full);
  expect(readFileSync(file, "utf8")).toBe(JSON.stringify(load));
  save(file, readPrimary(file), next);
  expect(readPrimary(file)).toEqual(next);
  expect(decode(readFileSync(file + ".previous", "utf8"))).toEqual(full);
});

it("rejects incomplete or unrelated evidence of a first journal upgrade", () => {
  const file = join(mkdtempSync(join(tmpdir(), "river-")), "shift");
  writeFileSync(file, JSON.stringify(load));
  writeFileSync(file + ".previous", encode(full));
  expect(() => readPrimary(file)).toThrow();
  for (const data of ["{", "[]", encode(full), encode(restore('["weave","fit","planks","rope","unload"]'))]) {
    writeFileSync(file + ".tmp", data);
    expect(() => readPrimary(file)).toThrow();
  }
  writeFileSync(file + ".tmp", encode(restore(JSON.stringify([...load, "unload"]))));
  writeFileSync(file, "[]");
  expect(() => readPrimary(file)).toThrow();
  writeFileSync(file, JSON.stringify(load));
  writeFileSync(file + ".previous", JSON.stringify(load));
  expect(() => readPrimary(file)).toThrow();
});

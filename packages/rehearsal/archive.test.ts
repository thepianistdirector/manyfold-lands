import { it, expect } from "vitest";
import { council } from "./council.js";
import { play } from "./river.js";
import { inspect, branch, trip, compare, readFork, pack, publicRecord } from "../sim/src/archive.js";

it("plays opposite histories without a reference to the town, its private stores or its log", () => {
  const funded = play(council(), "port");
  if (typeof funded === "string") throw Error(funded);
  const live = { ...funded, privateNote: "PRIVATE", secretStore: 1024 };
  const snapshot = JSON.stringify(live);
  const record = publicRecord(live.crossing!);
  expect(record).toEqual({ schema: "crossing/1", recorded: "port" });
  const initial = branch(record, "repair");
  const next = trip(initial, "inland");
  expect(initial.moves).toEqual([]);
  expect(readFork(JSON.parse(JSON.stringify(next)))).toEqual(next);
  expect(() => trip(next, "inland")).toThrow(/complete/);
  expect(compare(record).inland).toEqual({ recorded: 2, alternate: 1 });
  expect(compare(record).coast).toEqual({ recorded: 1, alternate: 2 });
  const files = pack(next, ["chronicle", "fork", "routes"]);
  expect(Object.keys(files)).toEqual(["chronicle.md", "fork.json", "routes.json"]);
  expect(JSON.parse(files["fork.json"]!)).toEqual(next);
  expect(JSON.stringify(files)).not.toMatch(/PRIVATE|1024|handle|cartId|token|depot|players/);
  expect(Object.keys(pack(next, ["chronicle"]))).toEqual(["chronicle.md"]);
  expect(JSON.stringify(live)).toBe(snapshot);
});

it("rejects foreign versions, hidden fields, impossible trips and forged balances", () => {
  const record = { schema: "crossing/1", recorded: "repair" };
  for (const bad of [null, {}, { ...record, schema: "crossing/2" }, { ...record, seed: 2 },
    { ...record, recorded: "constructor" }, { ...record, players: [] }]) {
    expect(() => inspect(bad)).toThrow();
  }
  const f = branch(record, "port");
  for (const bad of [{ ...f, balances: {} }, { ...f, moves: ["coast","coast"] },
    { ...f, moves: ["grant"] }, { ...f, scenario: "bad" }, { ...f, moves: [null] }]) {
    expect(() => readFork(bad)).toThrow();
  }
  expect(() => pack(f, ["save"])).toThrow();
  expect(() => pack(f, [])).toThrow();
});

it("returns only the schema it checked, even for a changing property", () => {
  let reads = 0;
  const input = {
    get schema() { return ++reads === 1 ? "crossing/1" : "crossing/2"; },
    recorded: "port"
  };
  expect(inspect(input)).toEqual({ schema: "crossing/1", recorded: "port" });
  expect(reads).toBe(1);
  expect(() => inspect(input)).toThrow("Unsupported crossing rules.");
});

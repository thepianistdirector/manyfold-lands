import { it, expect } from "vitest";
import { begin, play, restore, type Shift } from "./river.js";
import { RESOURCE_TYPES as keys } from "../sim/src/index.js";

function step(s: Shift, action: string) {
  const next = play(s, action);
  if (typeof next === "string") throw new Error(action + " — " + next);
  return next;
}

function count(s: Shift) {
  const { depots, players } = s.world;
  return keys.map(k => [...Object.values(depots), ...Object.values(players)]
    .reduce((n, c) => n + c.stock[k], s.fitted[k]));
}

it("changes the second pier, preserves a loaded cart across a save and refuses a full cart", () => {
  const initial = begin();
  let s = step(initial, "fit");
  expect(s.spans).toBe(1);
  expect(play(s, "rope")).toMatch(/rope/i);
  s = step(step(step(s, "weave"), "planks"), "rope");
  const saved = JSON.stringify(s.log);
  expect(play(s, "timber")).toMatch(/room/i);
  expect(JSON.stringify(s.log)).toBe(saved);
  expect(count(s)).toEqual([27, 28, 6, 4]);
  expect(restore(saved)).toEqual(s);
  expect(() => restore('["fit","unknown"]')).toThrow();
  expect(() => restore('["fit",')).toThrow();
  s = step(step(restore(saved), "unload"), "fit");
  expect(s.spans).toBe(2);
  expect(s.world.depots.workshop.stock.rope).toBe(1);
  expect(count(s)).toEqual([27, 28, 6, 4]);
  expect(initial).toEqual(begin());
});

it("makes milling twice a real tradeoff and recovers by bringing timber", () => {
  const s = step(step(begin(), "mill"), "mill");
  expect(play(s, "weave")).toMatch(/timber/i);
  expect(step(step(step(s, "timber"), "unload"), "weave").world.depots.workshop.stock.rope).toBe(2);
});

it("opens all six spans and leaves a vote for the next shift", () => {
  let s = begin();
  const run = (...actions: string[]) => { for (const a of actions) s = step(s, a); };
  for (let i = 0; i < 4; i++) run("timber", "unload");
  for (let i = 0; i < 7; i++) run("mill");
  for (let i = 0; i < 4; i++) run("weave");
  for (let i = 0; i < 2; i++) run("stone", "unload");
  for (let i = 0; i < 8; i++) run("planks", "rope", "unload");
  for (let i = 0; i < 6; i++) run("fit");
  expect(s.spans).toBe(6);
  expect(count(s)).toEqual([10, 28, 20, 10]);
  expect(s.fitted).toEqual({ timber: 0, stone: 12, planks: 20, rope: 10 });
  expect(play(s, "fit")).toMatch(/open/i);
  run("granary");
  expect(restore(JSON.stringify(s.log)).priority).toBe("granary");
});

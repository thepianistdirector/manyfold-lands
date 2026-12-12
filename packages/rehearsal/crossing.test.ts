import { route, successionRoute } from "../sim/src/crossing.js";
import { invoke } from "./operations.js";
import { expect, it } from "vitest";
import { begin, play, restore, type Shift } from "./river.js";
import { council } from "./council.js";

function step(s: Shift, action: string) {
  const result = play(s, action);
  if (typeof result === "string") throw Error(result);
  return result;
}

function reconcile(s: Shift) {
  for (const key of ["stone", "timber", "planks", "rope"] as const) {
    const loose = [...Object.values(s.world.depots), ...Object.values(s.world.players)]
      .reduce((n, c) => n + c.stock[key], 0);
    const charter = s.crossing && key === "timber" ? 4 : 0;
    const succession = s.crossing?.succession;
    const allocated = succession && (key === "timber" || key === "stone") ? succession[key] : 0;
    const freight = (s.crossing?.delivered[key] ?? 0) + allocated;
    // Independent of the route rules. Recount all recipe inputs and outputs from the log.
    const mills = s.log.filter(x => x === "mill").length;
    const rope = s.log.filter(x => x === "weave").length;
    const expected = { timber: 28 - 2 * mills - rope, stone: 28, planks: 6 + 2 * mills, rope: 2 + 2 * rope };
    expect(loose + s.fitted[key] + charter + freight).toBe(expected[key]);
  }
}

it.each(["repair", "port"])("inherits the %s delivery, including a restart at the ford", choice => {
  const before = council();
  expect(before.spans).toBe(6);
  expect(before.priority).toBe("granary");
  expect(play(before, "inland")).toMatch(/charter/i);
  let s = step(before, choice);
  expect(s.crossing?.charter).toBe(choice);
  reconcile(s);
  expect(play(s, "repair")).toMatch(/funded/i);
  s = step(s, "inland");
  expect(s.crossing?.delivered.stone).toBe(choice === "repair" ? 6 : 3);
  const saved = JSON.stringify(s.log);
  expect(restore(saved)).toEqual(s);
  s = restore(saved);
  if (choice === "port") s = step(s, "inland");
  expect(play(s, "inland")).toMatch(/complete/i);
  s = step(s, "coast");
  if (choice === "repair") s = step(s, "coast");
  expect(s.crossing?.trips).toEqual(choice === "port" ? { inland: 2, coast: 1 } : { inland: 1, coast: 2 });
  expect(s.crossing?.delivered).toEqual({ stone: 6, timber: 6, rope: 0, planks: 0 });
  reconcile(s);
  expect(restore(JSON.stringify(s.log))).toEqual(s);
  expect(before).toEqual(council());
});

it("protects unpledged supplies and never debits a partial charter", () => {
  expect(typeof play(begin(), "port")).toBe("string");
  const s = council();
  const empty = { timber: 0, stone: 0, planks: 0, rope: 0 };
  const short = { ...s, world: { ...s.world, depots: { ...s.world.depots,
    westYard: { stock: { ...empty, timber: 2 }, capacity: 6 },
    workshop: { stock: { ...empty, timber: 1 }, capacity: 6 }
  } } };
  const copy = structuredClone(short);
  expect(play(short, "port")).toMatch(/timber/i);
  expect(short).toEqual(copy);
});

it("leaves private player loads out of the charter and both freight routes", () => {
  const s = council();
  const privateLoad = { ...s.world.players.cart!, id: "other", handle: "Hidden",
    stock: { timber: 6, stone: 0, planks: 0, rope: 0 } };
  const start = { ...s, world: { ...s.world, players: { ...s.world.players, other: privateLoad } } };
  const result = ["port", "coast", "inland", "inland"].reduce(step, start);
  expect(result.world.players.other).toBe(privateLoad);
  expect(JSON.stringify(result.crossing)).not.toContain("Hidden");
});

it.each(["port", "repair"])("a later crew can challenge the %s charter at an actual cost", choice => {
  const funded = step(council(), choice);
  expect(play(funded, "extend")).toMatch(/supply/i);
  const second = ["inland", "coast", choice === "port" ? "inland" : "coast"].reduce(step, funded);
  for (const decision of ["reserve","extend"]) {
    let s = step(second, decision);
    expect(s.crossing?.delivered.timber).toBe(2);
    reconcile(s);
    const spent = s.crossing?.succession;
    expect(spent?.allocation).toBe(decision === "reserve" ? "granary" : choice === "port" ? "bridge" : "port");
    expect(spent?.timber).toBe(4);
    expect(typeof play(s, "coast")).toBe("string");
    expect(typeof play(s, "extend")).toBe("string");
    s = step(restore(JSON.stringify(s.log)), "carry");
    expect(s.crossing?.succession?.stone).toBe(decision === "reserve" ? 3 : 6);
    if (decision === "reserve") s = step(s, "carry");
    expect(s.crossing?.succession?.stone).toBe(6);
    expect(s.crossing?.succession?.trips).toBe(decision === "reserve" ? 2 : 1);
    expect(typeof play(s, "carry")).toBe("string");
    expect(restore(JSON.stringify(s.log))).toEqual(s);
    reconcile(s);
    expect(s.world.depots.westYard.stock.stone).toBe(4);
    expect(s.crossing?.delivered.stone).toBe(6);
    expect(second.crossing?.delivered.timber).toBe(6);
  }
});

it.each(["repair","port"])("a detached %s council agrees with the town for every order and later choice", scenario => {
  const archive = { schema:"crossing/1", recorded:"port" };
  const slow = scenario === "port" ? "inland" : "coast";
  const fast = slow === "coast" ? "inland" : "coast";
  for (const moves of [[fast,slow,slow],[slow,fast,slow],[slow,slow,fast]]) {
    const fork = { archive, scenario, moves };
    for (const decision of ["extend","reserve"]) {
      const args = { fork, decision, trips:0 };
      let town = [scenario,...moves,decision].reduce(step,council());
      const expected = scenario === "repair"
        ? (decision === "extend" ? "port" : "footpath")
        : (decision === "extend" ? "bridge" : "ford");
      const n = decision === "extend" ? 1 : 2;
      for (let trips=0; trips<=n; trips++) {
        const result = invoke("council.replay",{...args,trips});
        const leg = town.crossing!.succession!;
        expect(leg.route).toBe(expected);
        expect(result).toEqual({decision,trips,route:expected,stone:leg.stone,
          remaining:6-leg.stone,allocated:4,loose:2,required:n});
        reconcile(town);
        if (trips<n) town=step(town,"carry");
      }
      for (const trips of [-1,0.5,n+1,"1"]) expect(() => invoke("council.replay",{...args,trips})).toThrow();
      for (const bad of [{...fork,moves:[slow]}, {...fork,players:[]}]) {
        expect(() => invoke("council.replay",{...args,fork:bad})).toThrow();
      }
      expect(() => invoke("council.replay",{...args,decision:"tax"})).toThrow();
    }
  }
});

it("keeps the coastal supply order distinct from the next crew's stone", () => {
  expect(route("repair", "coast").material).toBe("timber");
  expect(successionRoute("repair", "reserve")).toEqual({ name:"footpath", capacity:3, material:"stone" });
  expect(successionRoute("repair", "extend")).toEqual({ name:"port", capacity:6, material:"stone" });
  expect(successionRoute("port", "reserve")).toEqual({ name:"ford", capacity:3, material:"stone" });
  expect(successionRoute("port", "extend")).toEqual({ name:"bridge", capacity:6, material:"stone" });
});

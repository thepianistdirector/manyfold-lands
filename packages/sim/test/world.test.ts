import { expect, it } from "vitest";
import {
  advanceTick, createRiversideWorld, RESOURCE_TYPES, transfer,
  type Holder, type RiversideWorld, type Player
} from "../src/index.js";

const yard = { depot: "westYard" } as const;
const shop = { depot: "workshop" } as const;
const ada = { player: "constructor" };
const ben = { player: "__proto__" };
const player = (id: string, connected = true): Player => ({
  id, handle: "River " + id, connected, role: "courier", capacity: 6,
  stock: { timber: 0, stone: 0, planks: 0, rope: 0 }
});
function start(): RiversideWorld {
  return {
    ...createRiversideWorld(1),
    players: {
      [ada.player]: player(ada.player), [ben.player]: player(ben.player),
      away: player("away", false)
    }
  };
}
function totals(world: RiversideWorld) {
  const all = [...Object.values(world.depots), ...Object.values(world.players)];
  return RESOURCE_TYPES.map(key => all.reduce((n, h) => n + h.stock[key], 0));
}
const move = (from: Holder, to: Holder, amount: number) =>
  ({ from, to, material: "timber", amount } as const);

it("starts at the documented river and advances only by explicit ticks", () => {
  const w = createRiversideWorld(1);
  expect(w).toMatchObject({ seed: 1, config: { playerCap: 32 }, eventCounter: 0, tick: 0 });
  expect(w.depots.westYard.stock).toEqual({ timber: 24, stone: 24, planks: 0, rope: 0 });
  expect(w.depots.workshop.stock).toEqual({ timber: 4, stone: 0, planks: 2, rope: 0 });
  expect(w.depots.bridgehead.stock).toEqual({ timber: 0, stone: 4, planks: 4, rope: 2 });
  expect(totals(w)).toEqual([28, 28, 6, 2]);
  expect(advanceTick(w, 5)).toEqual({ ...w, tick: 5 });
  expect(w.tick).toBe(0);
  for (const n of [-1, 1.1, Infinity, NaN, 2 ** 53]) {
    expect(() => advanceTick(w, n)).toThrow(RangeError);
    expect(() => createRiversideWorld(n)).toThrow(RangeError);
  }
  expect(() => advanceTick(advanceTick(w, Number.MAX_SAFE_INTEGER), 1)).toThrow(RangeError);
});

it("passes a load between two people, returns it to a depot and conserves every material", () => {
  let world = advanceTick(start(), 3);
  for (const cmd of [move(yard, ada, 6), move(ada, ben, 6), move(ben, shop, 6), move(shop, yard, 2)]) {
    const before = structuredClone(world);
    const result = transfer(world, cmd);
    expect(result.ok).toBe(true);
    expect(world).toEqual(before);
    expect(result.world.tick).toBe(3);
    expect(totals(result.world)).toEqual([28, 28, 6, 2]);
    world = result.world;
  }
  expect(world.depots.workshop.stock.timber).toBe(8);
  expect(world.depots.westYard.stock.timber).toBe(20);
});

it("lets only the first Courier take the last two planks", () => {
  const cmd = { ...move(shop, ada, 2), material: "planks" } as const;
  const first = transfer(start(), cmd);
  expect(first.world.players[ada.player]?.stock.planks).toBe(2);
  const second = transfer(first.world, { ...cmd, to: ben });
  expect(second).toEqual({ ok: false, reason: "insufficient_stock", world: first.world });
  expect(second.world.players[ben.player]?.stock.planks).toBe(0);
});

it("refuses the entire move without changing any container", () => {
  const loaded = transfer(start(), { ...move(shop, ada, 2), material: "planks" }).world;
  const cases = [
    ...[0, -1, 0.5, 2 ** 53, NaN, Infinity].map(n => [move(yard, ada, n), "invalid_amount"] as const),
    [move(yard, yard, 2), "same_holder"], [move(ada, { ...ada }, 1), "same_holder"],
    [move(yard, ada, 5), "full"], [move(shop, ben, 5), "insufficient_stock"],
    [move(yard, { player: "away" }, 1), "disconnected"],
    [move({ player: "away" }, yard, 1), "disconnected"],
    [move({ player: "toString" }, yard, 1), "unknown_holder"],
    [move(shop, { depot: "constructor" } as unknown as Holder, 1), "unknown_holder"],
    [{ ...move(shop, ada, 1), material: "constructor" as "rope" }, "unknown_material"]
  ] as const;
  for (const [cmd, reason] of cases) {
    const before = structuredClone(loaded);
    const result = transfer(loaded, cmd);
    expect(result).toEqual({ ok: false, reason, world: before });
    expect(result.world).toBe(loaded);
    expect(JSON.stringify(loaded)).toBe(JSON.stringify(before));
  }
});

it("checks remaining room before addition, including at the safe integer limit", () => {
  const w = start();
  const full = { capacity: Number.MAX_SAFE_INTEGER,
    stock: { timber: Number.MAX_SAFE_INTEGER - 1, stone: 0, planks: 0, rope: 0 } };
  const high = { ...w, depots: { ...w.depots, workshop: full } };
  const copy = structuredClone(high);
  expect(transfer(high, move(yard, shop, 2))).toEqual({ ok: false, reason: "full", world: copy });
  expect(transfer(high, move(yard, shop, 1)).world.depots.workshop.stock.timber)
    .toBe(Number.MAX_SAFE_INTEGER);
  expect(high).toEqual(copy);
});

it("resumes a loaded player from a JSON fixture without a second pickup", () => {
  const loaded = transfer(start(), move(yard, ada, 4)).world;
  const courier = loaded.players[ada.player]!;
  const away = { ...loaded, players: { ...loaded.players, [ada.player]: { ...courier, connected: false } } };
  const saved: RiversideWorld = JSON.parse(JSON.stringify(away));
  const drop = move(ada, shop, 4);
  expect(transfer(saved, drop)).toEqual({ ok: false, reason: "disconnected", world: away });
  const returned = { ...saved, players: { ...saved.players, [ada.player]: { ...saved.players[ada.player]!, connected: true } } };
  expect(returned).toEqual(loaded);
  const delivered = transfer(returned, drop).world;
  expect(delivered.depots.workshop.stock.timber).toBe(8);
  expect(totals(delivered)).toEqual(totals(start()));
});

it("keeps twenty in the yard after taking four timber and refusing three more", () => {
  const first = transfer(start(), move(yard, ada, 4));
  const again = transfer(first.world, move(yard, ada, 3));
  expect(again).toMatchObject({ ok: false, reason: "full" });
  expect(again.world).toBe(first.world);
  expect(again.world.depots.westYard.stock.timber).toBe(20);
  expect(again.world.players[ada.player]?.stock.timber).toBe(4);
  expect(totals(again.world)).toEqual([28, 28, 6, 2]);
});

it("rejects malformed commands and non-string, mixed or inherited endpoints without debit or credit", () => {
  const world = transfer(start(), move(yard, ada, 2)).world;
  const before = structuredClone(world);
  const valid = move(yard, ada, 1);
  for (const cmd of [
    { ...valid, to: { depot: ["westYard"] } },
    { ...valid, from: ada, to: { player: [ada.player] } },
    { ...valid, from: { ...yard, ...ada } }, { ...valid, to: { ...ada, extra: 1 } },
    { ...valid, to: Object.create(ada) }, { ...valid, from: null }, { ...valid, to: 1 },
    { ...valid, to: { get player() { throw Error("not data"); } } },
    null, [], {}, { ...valid, extra: 1 }, Object.create(valid)
  ]) {
    const result = transfer(world, cmd as typeof valid);
    expect(totals(result.world)).toEqual(totals(before));
    expect(result.ok).toBe(false);
    expect(result.world).toBe(world);
    expect(result.world).toEqual(before);
  }
});

it("refuses two identifiers for the same resolved container", () => {
  const w = start();
  const alias = { ...w, depots: { ...w.depots, workshop: w.depots.westYard } };
  expect(transfer(alias, move(yard, shop, 1))).toEqual({ok:false, reason:"same_holder", world:alias});
});

it("keeps the default seed through a save when JavaScript omits the argument", () => {
  const world = createRiversideWorld(undefined as unknown as number);
  expect(JSON.parse(JSON.stringify(world))).toMatchObject({ seed: 1 });
});

it("still counts carried rope if a JavaScript display tries to shorten the resource list", () => {
  const load = transfer(start(), {
    from: { depot: "bridgehead" }, to: ada, material: "rope", amount: 2
  });
  expect(load.ok).toBe(true);
  const shortened = Reflect.set(RESOURCE_TYPES, "length", 3);
  try {
    const overfull = transfer(load.world, move(yard, ada, 6));
    expect(overfull).toEqual({ ok: false, reason: "full", world: load.world });
    const fits = transfer(load.world, move(yard, ada, 4));
    expect(fits.ok).toBe(true);
    expect(fits.world.players[ada.player]?.stock).toMatchObject({ rope: 2, timber: 4 });
    expect(totals(fits.world)).toEqual([28, 28, 6, 2]);
  } finally {
    if (shortened) Reflect.set(RESOURCE_TYPES, 3, "rope");
  }
});

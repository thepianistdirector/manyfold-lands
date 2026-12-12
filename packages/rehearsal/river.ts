import { cross, type Crossing } from "../sim/src/crossing.js";
import { createRiversideWorld, transfer, RESOURCE_TYPES, type RiversideWorld, type Stock } from "../sim/src/index.js";

export const jobs = {
  Builder: { fit: "Fit available pieces" },
  Courier: { planks: "Load 2 planks", rope: "Load 1 rope", stone: "Load 4 stone",
    timber: "Load 4 timber", unload: "Deliver cart" },
  Fabricator: { weave: "Weave 2 rope", mill: "Mill 2 planks" },
  Successor: { granary: "Save for a granary", sawmill: "Save for a sawmill" },
  Council: { repair: "Reinforce the bridge", port: "Build the port" },
  Heirs: { inland: "Haul stone inland", coast: "Send timber to the coast" },
  Stewards: { reserve: "Keep the original pledge", extend: "Fund the missing route" },
  Carriers: { carry: "Carry the next load" }
};

export interface Shift {
  world: RiversideWorld;
  spans: number;
  fitted: Stock;
  need: Stock;
  log: string[];
  last: string;
  priority?: string;
  partial?: boolean;
  crossing?: Crossing;
}

const empty = { timber: 0, stone: 0, planks: 0, rope: 0 };
function cost(span: number): Stock {
  const bank = span === 1 || span === 6;
  return span > 6 ? empty : { timber: 0, stone: 2, planks: bank ? 2 : 4, rope: bank ? 1 : 2 };
}

export function begin(): Shift {
  const world = createRiversideWorld(1);
  return {
    world: { ...world, players: {
      cart: { id: "cart", role: "courier", handle: "Courier", capacity: 6, connected: true, stock: empty }
    } },
    spans: 0, fitted: empty, need: cost(1), log: [], last: "The first load is waiting at the Bridgehead."
  };
}

export function play(s: Shift, action: string): Shift | string {
  let { world, need, spans } = s;
  const { workshop, bridgehead } = world.depots;
  const cart = { player: "cart" };
  // In this turn-based rehearsal one accepted move is exactly one tick and one event.
  const next = (last: string): Shift => ({
    ...s, world: { ...world, tick: world.tick + 1, eventCounter: world.eventCounter + 1 },
    spans, need, log: [...s.log, action], last
  });
  if (spans === 6) {
    if (!s.priority && Object.hasOwn(jobs.Successor, action)) {
      return { ...next("The next crew favours a " + action + "."), priority: action };
    }
    if (!s.priority) return "The crossing is open. Choose a priority before funding a charter.";
    const result = cross(world, s.crossing, action, s.priority);
    if (typeof result === "string") return result;
    world = result.world;
    return { ...next(result.message), crossing: result.crossing };
  }
  if (action === "fit") {
    const stock = { ...bridgehead.stock };
    const fitted = { ...s.fitted };
    const remaining = { ...need };
    const used = [];
    for (const key of RESOURCE_TYPES) {
      const n = Math.min(need[key], stock[key]);
      if (n) used.push(n + " " + key);
      stock[key] -= n;
      fitted[key] += n;
      remaining[key] -= n;
    }
    if (!used.length) return "Nothing fits yet. Bring the missing pieces to the Bridgehead.";
    world = { ...world, depots: { ...world.depots, bridgehead: { ...bridgehead, stock } } };
    const complete = Object.values(remaining).every(n => !n);
    if (complete) spans++;
    need = complete ? cost(spans + 1) : remaining;
    return { ...next("Builder fitted " + used.join(", ") + (complete ? ". Span " + spans + " complete!" : ".")), fitted, partial: !complete };
  }
  if (action === "mill" || action === "weave") {
    const stock = { ...workshop.stock };
    const output = action === "mill" ? "planks" : "rope";
    const input = output === "planks" ? 2 : 1;
    if (stock.timber < input) return "Bring " + (input - stock.timber) + " more timber to the Workshop.";
    // Avoid spending the last timber on unusable surplus in this finite rehearsal.
    const made = world.players.cart!.stock[output] + stock[output] + bridgehead.stock[output] + s.fitted[output];
    if (made >= (output === "planks" ? 20 : 10)) return "Enough " + output + " for all six spans. Deliver the rest.";
    stock.timber -= input;
    stock[output] += 2;
    world = { ...world, depots: { ...world.depots, workshop: { ...workshop, stock } } };
    return next("Fabricator turned " + input + " timber into 2 " + output + ".");
  }
  if (action === "unload") {
    const load = world.players.cart!.stock;
    const lines = [];
    for (const material of RESOURCE_TYPES) {
      const amount = load[material];
      if (!amount) continue;
      const depot = material === "timber" ? "workshop" : "bridgehead";
      const result = transfer(world, { from: cart, to: { depot }, material, amount });
      if (!result.ok) return "No room at the destination. The cart is unchanged.";
      world = result.world;
      lines.push(amount + " " + material + (material === "timber" ? " to the Workshop" : " to the Bridgehead"));
    }
    return lines.length ? next("Courier delivered " + lines.join(", ") + ".") : "Load the cart first.";
  }
  const material = RESOURCE_TYPES.find(k => k === action);
  if (!material) return "Choose a job on the river.";
  const depot = material === "timber" || material === "stone" ? "westYard" : "workshop";
  const amount = material === "rope" ? 1 : material === "planks" ? 2 : 4;
  const result = transfer(world, { from: { depot }, to: cart, material, amount });
  if (!result.ok) return result.reason === "full" ? "No room. Deliver the cart first."
    : "Need " + amount + " " + material + (depot === "workshop" ? " at the Workshop." : " at West Yard.");
  world = result.world;
  return next("Courier packed " + amount + " " + material + ".");
}

export function restore(data: string): Shift {
  const log: unknown = JSON.parse(data);
  if (!Array.isArray(log)) throw new Error("Invalid shift");
  let s = begin();
  for (const action of log) {
    const next = typeof action === "string" && play(s, action);
    if (!next || typeof next === "string") throw new Error("Cannot replay shift");
    s = next;
  }
  return s;
}

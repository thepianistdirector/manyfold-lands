import type { RiversideWorld, Stock } from "./world.js";

export type Charter = "port" | "repair";
export type Destination = "inland" | "coast";

export interface Succession {
  readonly allocation: "bridge" | "port" | "granary" | "sawmill";
  readonly timber: 4;
  readonly route: "bridge" | "port" | "ford" | "footpath";
  readonly capacity: number;
  readonly stone: number;
  readonly trips: number;
}

export interface Crossing {
  readonly succession?: Succession;
  readonly charter: Charter;
  readonly delivered: Stock;
  readonly trips: Readonly<Record<Destination, number>>;
}

export function route(charter: Charter, to: Destination) {
  if (to === "inland") return charter === "repair"
    ? { name: "bridge", capacity: 6, material: "stone" } as const
    : { name: "ford", capacity: 3, material: "stone" } as const;
  return charter === "port"
    ? { name: "port", capacity: 6, material: "timber" } as const
    : { name: "footpath", capacity: 3, material: "timber" } as const;
}

export function successionRoute(charter: Charter, decision: "extend" | "reserve") {
  const target = charter === "port" ? "inland" : "coast";
  const alternative = charter === "port" ? "repair" : "port";
  // The third crew carries stone even when the coast originally ordered timber.
  return { ...route(decision === "extend" ? alternative : charter, target), material: "stone" } as const;
}

// Only the three depots and this rehearsal's shared cart pledge stock.
// Stage the entire consignment. A shortfall discards all tentative debits.
function collect(world: RiversideWorld, key: "stone" | "timber", amount: number) {
  const depots = { ...world.depots };
  for (const id of ["westYard", "workshop", "bridgehead"] as const) {
    const { stock } = depots[id];
    const take = Math.min(stock[key], amount);
    depots[id] = { ...depots[id], stock: { ...stock, [key]: stock[key] - take } };
    amount -= take;
  }
  if (!amount) return { ...world, depots };
  const cart = world.players.cart;
  if (!cart?.connected || cart.stock[key] < amount) return;
  const stock = { ...cart.stock, [key]: cart.stock[key] - amount };
  return { ...world, depots, players: { ...world.players, cart: { ...cart, stock } } };
}

export function cross(world: RiversideWorld, current: Crossing | undefined, action: string, priority: string):
    { world: RiversideWorld; crossing: Crossing; message: string } | string {
  if (action === "port" || action === "repair") {
    if (current) return "The charter is already funded.";
    const paid = collect(world, "timber", 4);
    if (!paid) return "The charter needs four timber.";
    const crossing = {
      charter: action, delivered: { timber: 0, stone: 0, rope: 0, planks: 0 },
      trips: { inland: 0, coast: 0 }
    } satisfies Crossing;
    return { world: paid, crossing, message: action === "port"
      ? "Four timber reached the port. The flood closed the neglected bridge."
      : "Four timber reinforced the bridge. The coast kept its footpath." };
  }
  if (!current) return "Deliver four timber to fund a charter first.";
  if (current.succession) {
    if (action !== "carry") return "The second council has already chosen.";
    const old = current.succession;
    const amount = Math.min(old.capacity, 6 - old.stone);
    if (!amount) return "The last shipment is complete.";
    const next = collect(world, "stone", amount);
    if (!next) return "The last shipment needs more stone.";
    const succession = { ...old, trips: old.trips + 1, stone: old.stone + amount };
    return { world: next, crossing: { ...current, succession },
      message: "The next crew took " + amount + " stone by " + old.route + "." };
  }
  if (action === "reserve" || action === "extend") {
    if (current.delivered.stone !== 6 || current.delivered.timber !== 6) return "Supply both banks first.";
    if (priority !== "granary" && priority !== "sawmill") return "No recorded priority.";
    const path = successionRoute(current.charter, action);
    const allocation = action === "reserve" ? priority : current.charter === "port" ? "bridge" : "port";
    const succession: Succession = {
      allocation, timber: 4, route: path.name, capacity: path.capacity, stone: 0, trips: 0
    };
    const delivered = { ...current.delivered, timber: current.delivered.timber - succession.timber };
    return { world, crossing: { ...current, delivered, succession },
      message: "The second council set aside four of the six coastal timber for the " + allocation + "." };
  }
  if (action !== "inland" && action !== "coast") return "Choose a delivery.";
  const { name, material, capacity } = route(current.charter, action);
  const amount = Math.min(capacity, 6 - current.delivered[material]);
  if (!amount) return "That delivery is complete.";
  const next = collect(world, material, amount);
  if (!next) return "The stores lack " + material + " for this trip.";
  const trips = { ...current.trips, [action]: current.trips[action] + 1 };
  const delivered = { ...current.delivered, [material]: current.delivered[material] + amount };
  return { world: next, crossing: { ...current, trips, delivered },
    message: "Trip " + trips[action] + " by " + name + " delivered " + amount + " " + material + "." };
}

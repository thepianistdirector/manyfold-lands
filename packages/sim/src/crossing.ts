import type { RiversideWorld, Stock } from "./world.js";

export type Charter = "port" | "repair";
export type Destination = "inland" | "coast";

export interface Crossing {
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

export function cross(world: RiversideWorld, current: Crossing | undefined, action: string):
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

import { createDefaultSettlementConfig, RESOURCE_TYPES, type ResourceType, type Role } from "./index.js";

export type Stock = Readonly<Record<ResourceType, number>>;
export type Depot = "westYard" | "workshop" | "bridgehead";
export type Holder = { readonly depot: Depot } | { readonly player: string };

export interface Container {
  readonly capacity: number;
  readonly stock: Stock;
}

export interface Player extends Container {
  readonly id: string;
  readonly handle: string;
  readonly role: Role;
  readonly connected: boolean;
}

export interface RiversideWorld {
  readonly seed: number;
  readonly config: { readonly playerCap: number };
  readonly tick: number;
  readonly eventCounter: number;
  readonly depots: Readonly<Record<Depot, Container>>;
  readonly players: Readonly<Record<string, Player>>;
}

// No smaller depot limit is specified. The carrying limit belongs to each player.
function depot(timber: number, stone: number, planks: number, rope: number): Container {
  return { capacity: Number.MAX_SAFE_INTEGER, stock: { timber, stone, planks, rope } };
}

export function createRiversideWorld(seed: number): RiversideWorld {
  const config = createDefaultSettlementConfig(seed);
  return {
    seed, tick: 0, eventCounter: 0, config: { playerCap: config.maxPlayers },
    depots: {
      westYard: depot(24, 24, 0, 0),
      workshop: depot(4, 0, 2, 0),
      bridgehead: depot(0, 4, 4, 2)
    },
    players: {}
  };
}

export function advanceTick(world: RiversideWorld, n: number): RiversideWorld {
  if (!Number.isSafeInteger(n) || n < 0 || n > Number.MAX_SAFE_INTEGER - world.tick) {
    throw new RangeError("Tick advance must keep the clock within safe integer bounds");
  }
  return { ...world, tick: world.tick + n };
}

export interface Transfer {
  readonly from: Holder;
  readonly to: Holder;
  readonly material: ResourceType;
  readonly amount: number;
}

type Refusal = "unknown_holder" | "same_holder" | "disconnected" | "unknown_material"
  | "invalid_amount" | "insufficient_stock" | "full";
export type TransferResult = { ok: true; world: RiversideWorld }
  | { ok: false; reason: Refusal; world: RiversideWorld };

function find(world: RiversideWorld, holder: Holder): Container | Player | undefined {
  if ("player" in holder) {
    return Object.hasOwn(world.players, holder.player) ? world.players[holder.player] : undefined;
  }
  return Object.hasOwn(world.depots, holder.depot) ? world.depots[holder.depot] : undefined;
}

function put(world: RiversideWorld, holder: Holder, stock: Stock): RiversideWorld {
  if ("player" in holder) {
    const id = holder.player;
    const player = world.players[id]!; // Both endpoints were checked before the first write.
    return { ...world, players: { ...world.players, [id]: { ...player, stock } } };
  }
  const id = holder.depot;
  return { ...world, depots: { ...world.depots, [id]: { ...world.depots[id], stock } } };
}

// One authorised move. The command layer must deduplicate retries before calling this primitive.
export function transfer(world: RiversideWorld, { from, to, material, amount }: Transfer): TransferResult {
  const refuse = (reason: Refusal): TransferResult => ({ ok: false, reason, world });
  if (!Number.isSafeInteger(amount) || amount <= 0) return refuse("invalid_amount");
  if (!RESOURCE_TYPES.includes(material)) return refuse("unknown_material");
  const source = find(world, from);
  const target = find(world, to);
  if (!source || !target) return refuse("unknown_holder");
  if ("player" in from && "player" in to && from.player === to.player ||
      "depot" in from && "depot" in to && from.depot === to.depot) return refuse("same_holder");
  if (("connected" in source && !source.connected) ||
      ("connected" in target && !target.connected)) return refuse("disconnected");
  if (source.stock[material] < amount) return refuse("insufficient_stock");

  // Subtract first so even a full depot never produces an unsafe intermediate sum.
  const room = RESOURCE_TYPES.reduce((left, key) => left - target.stock[key], target.capacity);
  if (amount > room || amount > Number.MAX_SAFE_INTEGER - target.stock[material]) return refuse("full");

  const debit = { ...source.stock, [material]: source.stock[material] - amount };
  const credit = { ...target.stock, [material]: target.stock[material] + amount };
  return { ok: true, world: put(put(world, from, debit), to, credit) };
}

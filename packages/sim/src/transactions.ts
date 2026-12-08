import {
  DEPOT_IDS,
  RECIPES,
  RESOURCE_TYPES,
  ROLES,
  type ActorState,
  type CommandReceipt,
  type CommandResult,
  type ContainerRef,
  type DepotId,
  type DepotState,
  type ResourceBag,
  type ResourceType,
  type Role,
  type SettlementConfig,
  type SettlementState,
  type SimCommand,
  type SimErrorCode
} from "./types.js";

const DEFAULT_ACTOR_CAPACITY = 10;
const DEFAULT_DEPOT_CAPACITY = 100;

export function createEmptyBag(): ResourceBag {
  return { timber: 0, stone: 0, planks: 0, rope: 0 };
}

export function bagTotal(bag: ResourceBag): number {
  return RESOURCE_TYPES.reduce((sum, r) => sum + bag[r], 0);
}

export function createDefaultSettlementConfig(seed = 1): SettlementConfig {
  if (!Number.isInteger(seed) || seed < 0) {
    throw new RangeError("Settlement seed must be a non-negative integer");
  }
  return {
    regionId: "riverside-crossing-01",
    seed,
    minPlayers: 1,
    maxPlayers: 32,
    targetSessionMinutes: 45,
    bridgeSegmentsRequired: 6
  };
}

export function createSettlementState(options: { seed?: number; config?: SettlementConfig } = {}): SettlementState {
  const config = options.config ?? createDefaultSettlementConfig(options.seed ?? 1);
  return {
    config,
    tick: 0,
    eventSequence: 0,
    depots: {
      "west-yard": {
        id: "west-yard",
        capacity: DEFAULT_DEPOT_CAPACITY,
        inventory: { timber: 24, stone: 24, planks: 0, rope: 0 }
      },
      workshop: {
        id: "workshop",
        capacity: DEFAULT_DEPOT_CAPACITY,
        inventory: { timber: 4, stone: 0, planks: 2, rope: 0 }
      },
      bridgehead: {
        id: "bridgehead",
        capacity: DEFAULT_DEPOT_CAPACITY,
        inventory: { timber: 0, stone: 4, planks: 4, rope: 2 }
      }
    },
    actors: {},
    appliedCommands: {}
  };
}

export function countTotalResources(state: SettlementState): ResourceBag {
  const totals = createEmptyBag();
  for (const depotId of DEPOT_IDS) {
    const inv = state.depots[depotId].inventory;
    for (const r of RESOURCE_TYPES) totals[r] += inv[r];
  }
  for (const actor of Object.values(state.actors)) {
    for (const r of RESOURCE_TYPES) totals[r] += actor.inventory[r];
  }
  return totals;
}

function fail(state: SettlementState, errorCode: SimErrorCode, message: string): CommandResult {
  return { ok: false, deduplicated: false, state, errorCode, message };
}

/** Canonical JSON with sorted object keys, so equal payloads compare equal regardless of key order. */
export function commandFingerprint(cmd: SimCommand): string {
  const canon = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(canon);
    if (typeof v === "object" && v !== null) {
      const out: Record<string, unknown> = {};
      for (const k of Object.keys(v).sort()) out[k] = canon((v as Record<string, unknown>)[k]);
      return out;
    }
    return v;
  };
  return JSON.stringify(canon(cmd));
}

function commit(state: SettlementState, cmd: SimCommand, next: Omit<SettlementState, "tick" | "eventSequence" | "appliedCommands">): CommandResult {
  const receipt: CommandReceipt = { ok: true, fingerprint: commandFingerprint(cmd) };
  const nextState: SettlementState = {
    ...next,
    tick: state.tick + 1,
    eventSequence: state.eventSequence + 1,
    appliedCommands: {
      ...state.appliedCommands,
      [cmd.commandId]: receipt
    }
  };
  return { ok: true, deduplicated: false, state: nextState };
}

function getContainer(state: SettlementState, ref: ContainerRef): { capacity: number; inventory: ResourceBag } | null {
  if (ref.kind === "depot") {
    return state.depots[ref.id] ?? null;
  }
  return state.actors[ref.id] ?? null;
}

function setContainerInventory(state: SettlementState, ref: ContainerRef, inventory: ResourceBag): SettlementState {
  if (ref.kind === "depot") {
    const prev: DepotState = state.depots[ref.id];
    return {
      ...state,
      depots: {
        ...state.depots,
        [ref.id]: { ...prev, inventory }
      }
    };
  }
  const prev = state.actors[ref.id];
  if (!prev) return state;
  return {
    ...state,
    actors: {
      ...state.actors,
      [ref.id]: { ...prev, inventory }
    }
  };
}

function isValidRole(role: string): role is Role {
  return (ROLES as readonly string[]).includes(role);
}

function isValidDepot(id: string): id is DepotId {
  return (DEPOT_IDS as readonly string[]).includes(id);
}

export function applyCommand(state: SettlementState, cmd: SimCommand): CommandResult {
  if (typeof cmd.commandId !== "string" || cmd.commandId.trim().length === 0) {
    return fail(state, "invalid_command_id", "commandId must be a non-empty string");
  }

  const prior = state.appliedCommands[cmd.commandId];
  if (prior) {
    if (prior.fingerprint !== commandFingerprint(cmd)) {
      return fail(state, "command_id_conflict", `commandId ${cmd.commandId} was already used for a different command`);
    }
    return {
      ok: prior.ok,
      deduplicated: true,
      state,
      ...(prior.errorCode ? { errorCode: prior.errorCode } : {}),
      ...(prior.message ? { message: prior.message } : {})
    };
  }

  switch (cmd.type) {
    case "join_player": {
      if (!cmd.actorId.trim() || !cmd.handle.trim() || !isValidRole(cmd.role)) {
        return fail(state, "invalid_actor", "Actor id, handle, and role must be valid");
      }
      if (state.actors[cmd.actorId]) {
        return fail(state, "actor_already_exists", `Actor ${cmd.actorId} already exists`);
      }
      if (Object.keys(state.actors).length >= state.config.maxPlayers) {
        return fail(state, "capacity_reached", `Region capacity (${state.config.maxPlayers}) reached`);
      }
      const actor: ActorState = {
        id: cmd.actorId,
        handle: cmd.handle.trim(),
        role: cmd.role,
        connected: true,
        capacity: DEFAULT_ACTOR_CAPACITY,
        inventory: createEmptyBag()
      };
      return commit(state, cmd, {
        config: state.config,
        depots: state.depots,
        actors: { ...state.actors, [actor.id]: actor }
      });
    }

    case "switch_role": {
      const actor = state.actors[cmd.actorId];
      if (!actor) return fail(state, "unknown_actor", `Unknown actor ${cmd.actorId}`);
      if (!isValidRole(cmd.role)) return fail(state, "invalid_actor", `Invalid role ${String(cmd.role)}`);
      return commit(state, cmd, {
        config: state.config,
        depots: state.depots,
        actors: { ...state.actors, [actor.id]: { ...actor, role: cmd.role } }
      });
    }

    case "set_connection": {
      const actor = state.actors[cmd.actorId];
      if (!actor) return fail(state, "unknown_actor", `Unknown actor ${cmd.actorId}`);
      return commit(state, cmd, {
        config: state.config,
        depots: state.depots,
        actors: { ...state.actors, [actor.id]: { ...actor, connected: cmd.connected } }
      });
    }

    case "transfer_resource": {
      if (!Number.isInteger(cmd.amount) || cmd.amount <= 0) {
        return fail(state, "invalid_amount", "Transfer amount must be a positive integer");
      }
      if (cmd.from.kind === cmd.to.kind && cmd.from.id === cmd.to.id) {
        return fail(state, "same_container", "Source and destination containers must differ");
      }
      const src = getContainer(state, cmd.from);
      if (!src) {
        return fail(
          state,
          cmd.from.kind === "depot" ? "unknown_depot" : "unknown_actor",
          `Unknown source ${cmd.from.kind}:${cmd.from.id}`
        );
      }
      const dst = getContainer(state, cmd.to);
      if (!dst) {
        return fail(
          state,
          cmd.to.kind === "depot" ? "unknown_depot" : "unknown_actor",
          `Unknown destination ${cmd.to.kind}:${cmd.to.id}`
        );
      }
      for (const ref of [cmd.from, cmd.to]) {
        if (ref.kind === "actor" && !state.actors[ref.id]?.connected) {
          return fail(state, "actor_disconnected", `Actor ${ref.id} is disconnected; reclaim its inventory instead`);
        }
      }
      if (src.inventory[cmd.resource] < cmd.amount) {
        return fail(
          state,
          "insufficient_stock",
          `Insufficient ${cmd.resource}: have ${src.inventory[cmd.resource]}, need ${cmd.amount}`
        );
      }
      if (bagTotal(dst.inventory) + cmd.amount > dst.capacity) {
        return fail(
          state,
          "capacity_exceeded",
          `Destination capacity (${dst.capacity}) exceeded by transfer of ${cmd.amount} ${cmd.resource}`
        );
      }
      const nextSrcBag: ResourceBag = { ...src.inventory, [cmd.resource]: src.inventory[cmd.resource] - cmd.amount };
      const nextDstBag: ResourceBag = { ...dst.inventory, [cmd.resource]: dst.inventory[cmd.resource] + cmd.amount };
      let updated = setContainerInventory(state, cmd.from, nextSrcBag);
      updated = setContainerInventory(updated, cmd.to, nextDstBag);
      return commit(state, cmd, {
        config: updated.config,
        depots: updated.depots,
        actors: updated.actors
      });
    }

    case "craft_recipe": {
      const crafter = state.actors[cmd.actorId];
      if (!crafter) return fail(state, "unknown_actor", `Unknown actor ${cmd.actorId}`);
      if (!crafter.connected) return fail(state, "actor_disconnected", `Actor ${crafter.id} is disconnected`);
      if (!isValidDepot(cmd.depotId)) return fail(state, "unknown_depot", `Unknown depot ${String(cmd.depotId)}`);
      const recipe = RECIPES[cmd.recipeId];
      if (!recipe) return fail(state, "unknown_recipe", `Unknown recipe ${String(cmd.recipeId)}`);
      const depot = state.depots[cmd.depotId];
      const nextBag: ResourceBag = { ...depot.inventory };

      for (const [res, qty] of Object.entries(recipe.inputs) as [ResourceType, number][]) {
        if (nextBag[res] < qty) {
          return fail(state, "insufficient_stock", `Missing ${qty - nextBag[res]} ${res} for ${recipe.id}`);
        }
        nextBag[res] -= qty;
      }
      for (const [res, qty] of Object.entries(recipe.outputs) as [ResourceType, number][]) {
        nextBag[res] += qty;
      }
      if (bagTotal(nextBag) > depot.capacity) {
        return fail(state, "capacity_exceeded", `Depot ${depot.id} lacks capacity for crafted output`);
      }

      const updated = setContainerInventory(state, { kind: "depot", id: cmd.depotId }, nextBag);
      return commit(state, cmd, {
        config: updated.config,
        depots: updated.depots,
        actors: updated.actors
      });
    }

    case "reclaim_disconnected_inventory": {
      const actor = state.actors[cmd.actorId];
      if (!actor) return fail(state, "unknown_actor", `Unknown actor ${cmd.actorId}`);
      if (actor.connected) {
        return fail(state, "actor_still_connected", `Actor ${actor.id} is still connected`);
      }
      if (!isValidDepot(cmd.targetDepotId)) {
        return fail(state, "unknown_depot", `Unknown depot ${String(cmd.targetDepotId)}`);
      }
      const carried = bagTotal(actor.inventory);
      if (carried === 0) {
        return fail(state, "nothing_to_reclaim", `Actor ${actor.id} carries no materials`);
      }
      const depot = state.depots[cmd.targetDepotId];
      if (bagTotal(depot.inventory) + carried > depot.capacity) {
        return fail(state, "capacity_exceeded", `Target depot ${depot.id} lacks space for reclaimed inventory`);
      }
      const nextDepotBag: ResourceBag = { ...depot.inventory };
      for (const r of RESOURCE_TYPES) {
        nextDepotBag[r] += actor.inventory[r];
      }
      let updated = setContainerInventory(state, { kind: "actor", id: actor.id }, createEmptyBag());
      updated = setContainerInventory(updated, { kind: "depot", id: depot.id }, nextDepotBag);
      return commit(state, cmd, {
        config: updated.config,
        depots: updated.depots,
        actors: updated.actors
      });
    }
  }
}

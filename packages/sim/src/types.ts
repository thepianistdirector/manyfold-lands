export const ROLES = ["builder", "courier", "fabricator"] as const;
export type Role = (typeof ROLES)[number];

export const RESOURCE_TYPES = ["timber", "stone", "planks", "rope"] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const DEPOT_IDS = ["west-yard", "workshop", "bridgehead"] as const;
export type DepotId = (typeof DEPOT_IDS)[number];

export const RECIPE_IDS = ["mill_planks", "weave_rope"] as const;
export type RecipeId = (typeof RECIPE_IDS)[number];

export type ResourceBag = Record<ResourceType, number>;

export interface SettlementConfig {
  readonly regionId: string;
  readonly seed: number;
  readonly minPlayers: number;
  readonly maxPlayers: number;
  readonly targetSessionMinutes: number;
  readonly bridgeSegmentsRequired: number;
}

export interface DepotState {
  readonly id: DepotId;
  readonly capacity: number;
  readonly inventory: ResourceBag;
}

export interface ActorState {
  readonly id: string;
  readonly handle: string;
  readonly role: Role;
  readonly connected: boolean;
  readonly capacity: number;
  readonly inventory: ResourceBag;
}

export type ContainerRef =
  | { readonly kind: "depot"; readonly id: DepotId }
  | { readonly kind: "actor"; readonly id: string };

export interface CommandReceipt {
  readonly ok: boolean;
  /** Canonical payload of the command that produced this receipt; a reused commandId must match it. */
  readonly fingerprint: string;
  readonly errorCode?: SimErrorCode;
  readonly message?: string;
}

export type SimErrorCode =
  | "invalid_command_id"
  | "command_id_conflict"
  | "actor_disconnected"
  | "invalid_amount"
  | "invalid_actor"
  | "actor_already_exists"
  | "capacity_reached"
  | "unknown_actor"
  | "unknown_depot"
  | "unknown_recipe"
  | "same_container"
  | "insufficient_stock"
  | "capacity_exceeded"
  | "actor_still_connected"
  | "nothing_to_reclaim";

export interface SettlementState {
  readonly config: SettlementConfig;
  readonly tick: number;
  readonly eventSequence: number;
  readonly depots: Record<DepotId, DepotState>;
  readonly actors: Record<string, ActorState>;
  readonly appliedCommands: Record<string, CommandReceipt>;
}

export type SimCommand =
  | {
      readonly commandId: string;
      readonly type: "join_player";
      readonly actorId: string;
      readonly handle: string;
      readonly role: Role;
    }
  | {
      readonly commandId: string;
      readonly type: "switch_role";
      readonly actorId: string;
      readonly role: Role;
    }
  | {
      readonly commandId: string;
      readonly type: "set_connection";
      readonly actorId: string;
      readonly connected: boolean;
    }
  | {
      readonly commandId: string;
      readonly type: "transfer_resource";
      readonly from: ContainerRef;
      readonly to: ContainerRef;
      readonly resource: ResourceType;
      readonly amount: number;
    }
  | {
      readonly commandId: string;
      readonly type: "craft_recipe";
      readonly actorId: string;
      readonly depotId: DepotId;
      readonly recipeId: RecipeId;
    }
  | {
      readonly commandId: string;
      readonly type: "reclaim_disconnected_inventory";
      readonly actorId: string;
      readonly targetDepotId: DepotId;
    };

export interface CommandResult {
  readonly ok: boolean;
  readonly deduplicated: boolean;
  readonly state: SettlementState;
  readonly errorCode?: SimErrorCode;
  readonly message?: string;
}

export interface RecipeDefinition {
  readonly id: RecipeId;
  readonly inputs: Partial<Record<ResourceType, number>>;
  readonly outputs: Partial<Record<ResourceType, number>>;
}

export const RECIPES: Record<RecipeId, RecipeDefinition> = {
  mill_planks: {
    id: "mill_planks",
    inputs: { timber: 2 },
    outputs: { planks: 2 }
  },
  weave_rope: {
    id: "weave_rope",
    inputs: { timber: 1 },
    outputs: { rope: 2 }
  }
};

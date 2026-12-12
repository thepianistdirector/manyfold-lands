export const ROLES = ["builder", "courier", "fabricator"] as const;
export type Role = (typeof ROLES)[number];

export const RESOURCE_TYPES = Object.freeze(["timber", "stone", "planks", "rope"] as const);
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export interface SettlementConfig {
  readonly regionId: string;
  readonly seed: number;
  readonly minPlayers: number;
  readonly maxPlayers: number;
  readonly targetSessionMinutes: number;
  readonly bridgeSegmentsRequired: number;
}

export function createDefaultSettlementConfig(seed = 1): SettlementConfig {
  if (!Number.isSafeInteger(seed) || seed < 0) {
    throw new RangeError("Settlement seed must be a non-negative safe integer");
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

export * from "./world.js";

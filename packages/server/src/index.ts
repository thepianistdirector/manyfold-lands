import { createDefaultSettlementConfig, type SettlementConfig } from "@manyfold-lands/sim";

export const SERVER_PROTOCOL_VERSION = 1 as const;

export interface CapacityDecision {
  readonly accepted: boolean;
  readonly reason?: string;
}

export function validatePlayerCapacity(
  currentPlayers: number,
  config: SettlementConfig = createDefaultSettlementConfig()
): CapacityDecision {
  if (!Number.isInteger(currentPlayers) || currentPlayers < 0) {
    return { accepted: false, reason: "Invalid current player count" };
  }
  if (currentPlayers >= config.maxPlayers) {
    return {
      accepted: false,
      reason: `Settlement region ${config.regionId} is at capacity (${config.maxPlayers} players)`
    };
  }
  return { accepted: true };
}

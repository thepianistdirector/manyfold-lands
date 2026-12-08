import { describe, expect, it } from "vitest";
import { ROLES, RESOURCE_TYPES, createDefaultSettlementConfig } from "../src/index.js";

describe("settlement config defaults", () => {
  it("defines the three cooperative riverside roles and base resources", () => {
    expect(ROLES).toEqual(["builder", "courier", "fabricator"]);
    expect(RESOURCE_TYPES).toEqual(["timber", "stone", "planks", "rope"]);
  });

  it("produces deterministic defaults targeting a 45-minute session up to 32 players", () => {
    const cfg = createDefaultSettlementConfig(42);
    expect(cfg.seed).toBe(42);
    expect(cfg.maxPlayers).toBe(32);
    expect(cfg.targetSessionMinutes).toBe(45);
    expect(cfg.bridgeSegmentsRequired).toBeGreaterThan(0);
  });

  it("rejects negative or non-integer seeds", () => {
    expect(() => createDefaultSettlementConfig(-1)).toThrow(RangeError);
    expect(() => createDefaultSettlementConfig(1.5)).toThrow(RangeError);
  });
});

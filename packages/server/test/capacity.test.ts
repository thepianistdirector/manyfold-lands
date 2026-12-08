import { describe, expect, it } from "vitest";
import { createDefaultSettlementConfig } from "@manyfold-lands/sim";
import { SERVER_PROTOCOL_VERSION, validatePlayerCapacity } from "../src/index.js";

describe("server capacity guard", () => {
  it("accepts players below the 32-player regional limit and refuses overload clearly", () => {
    const cfg = createDefaultSettlementConfig(7);
    expect(SERVER_PROTOCOL_VERSION).toBe(1);
    expect(validatePlayerCapacity(0, cfg)).toEqual({ accepted: true });
    expect(validatePlayerCapacity(31, cfg)).toEqual({ accepted: true });

    const refused = validatePlayerCapacity(32, cfg);
    expect(refused.accepted).toBe(false);
    expect(refused.reason).toContain("32");
  });

  it("rejects negative or non-integer player counts", () => {
    expect(validatePlayerCapacity(-1).accepted).toBe(false);
    expect(validatePlayerCapacity(2.5).accepted).toBe(false);
  });
});

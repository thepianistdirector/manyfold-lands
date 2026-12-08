import { describe, expect, it } from "vitest";
import { ROLES } from "@manyfold-lands/sim";
import { ROLE_ONBOARDING, formatRoleSummary } from "../src/index.js";

describe("client role onboarding cues", () => {
  it("provides a concise first-5-minute action for every settlement role", () => {
    for (const role of ROLES) {
      expect(ROLE_ONBOARDING[role].label.length).toBeGreaterThan(0);
      expect(ROLE_ONBOARDING[role].firstFiveMinAction.length).toBeGreaterThan(15);
      expect(formatRoleSummary(role)).toContain(ROLE_ONBOARDING[role].label);
    }
  });
});

import type { Role } from "@manyfold-lands/sim";

export interface RoleOnboardingInfo {
  readonly label: string;
  readonly firstFiveMinAction: string;
}

export const ROLE_ONBOARDING: Record<Role, RoleOnboardingInfo> = {
  builder: {
    label: "Builder",
    firstFiveMinAction: "Lay stone foundations and place planks on the active bridge pier."
  },
  courier: {
    label: "Courier",
    firstFiveMinAction: "Haul timber and stone from riverbank depots to the workshop and bridgehead."
  },
  fabricator: {
    label: "Fabricator",
    firstFiveMinAction: "Turn timber into planks and weave rope needed to secure each bridge span."
  }
};

export function formatRoleSummary(role: Role): string {
  const info = ROLE_ONBOARDING[role];
  return `${info.label}: ${info.firstFiveMinAction}`;
}

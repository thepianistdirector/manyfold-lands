import { DEPOT_IDS, RESOURCE_TYPES, ROLES, type ResourceBag, type SettlementState } from "./types.js";
import { bagTotal } from "./transactions.js";

export const SNAPSHOT_SCHEMA_VERSION = 1 as const;

export interface SettlementSnapshot {
  readonly schemaVersion: typeof SNAPSHOT_SCHEMA_VERSION;
  readonly seed: number;
  readonly tick: number;
  readonly eventSequence: number;
  readonly state: SettlementState;
}

export type SnapshotParseResult =
  | { readonly ok: true; readonly snapshot: SettlementSnapshot }
  | { readonly ok: false; readonly error: string };

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isValidBag(bag: unknown): bag is ResourceBag {
  if (!isRecord(bag)) return false;
  for (const r of RESOURCE_TYPES) {
    const val = bag[r];
    if (typeof val !== "number" || !Number.isInteger(val) || val < 0) {
      return false;
    }
  }
  return true;
}

export function serializeSnapshot(state: SettlementState): string {
  const envelope: SettlementSnapshot = {
    schemaVersion: SNAPSHOT_SCHEMA_VERSION,
    seed: state.config.seed,
    tick: state.tick,
    eventSequence: state.eventSequence,
    state
  };
  return JSON.stringify(envelope);
}

export function deserializeSnapshot(raw: string): SnapshotParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Malformed JSON snapshot payload" };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: "Snapshot payload must be a JSON object" };
  }
  if (parsed.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Unsupported snapshot schemaVersion: ${String(parsed.schemaVersion)} (expected ${SNAPSHOT_SCHEMA_VERSION})`
    };
  }
  if (
    typeof parsed.seed !== "number" ||
    !Number.isInteger(parsed.seed) ||
    parsed.seed < 0 ||
    typeof parsed.tick !== "number" ||
    !Number.isInteger(parsed.tick) ||
    parsed.tick < 0 ||
    typeof parsed.eventSequence !== "number" ||
    !Number.isInteger(parsed.eventSequence) ||
    parsed.eventSequence < 0
  ) {
    return { ok: false, error: "Snapshot envelope metadata (seed, tick, eventSequence) is invalid" };
  }

  const st = parsed.state;
  if (!isRecord(st) || !isRecord(st.config) || !isRecord(st.depots) || !isRecord(st.actors) || !isRecord(st.appliedCommands)) {
    return { ok: false, error: "Snapshot state structure is incomplete" };
  }
  if (st.config.seed !== parsed.seed || st.tick !== parsed.tick || st.eventSequence !== parsed.eventSequence) {
    return { ok: false, error: "Snapshot envelope metadata does not match inner state" };
  }

  for (const depotId of DEPOT_IDS) {
    const depot = st.depots[depotId];
    if (
      !isRecord(depot) ||
      depot.id !== depotId ||
      typeof depot.capacity !== "number" ||
      !Number.isInteger(depot.capacity) ||
      depot.capacity < 0 ||
      !isValidBag(depot.inventory) ||
      bagTotal(depot.inventory) > depot.capacity
    ) {
      return { ok: false, error: `Snapshot depot '${depotId}' is invalid` };
    }
  }

  for (const [actorId, actor] of Object.entries(st.actors)) {
    if (
      !isRecord(actor) ||
      actor.id !== actorId ||
      typeof actor.handle !== "string" ||
      !actor.handle.trim() ||
      typeof actor.role !== "string" ||
      !(ROLES as readonly string[]).includes(actor.role) ||
      typeof actor.connected !== "boolean" ||
      typeof actor.capacity !== "number" ||
      !Number.isInteger(actor.capacity) ||
      actor.capacity < 0 ||
      !isValidBag(actor.inventory) ||
      bagTotal(actor.inventory) > actor.capacity
    ) {
      return { ok: false, error: `Snapshot actor '${actorId}' is invalid` };
    }
  }

  for (const [commandId, receipt] of Object.entries(st.appliedCommands)) {
    if (!isRecord(receipt) || typeof receipt.ok !== "boolean" || typeof receipt.fingerprint !== "string") {
      return { ok: false, error: `Snapshot receipt '${commandId}' is invalid` };
    }
  }

  return {
    ok: true,
    snapshot: parsed as unknown as SettlementSnapshot
  };
}

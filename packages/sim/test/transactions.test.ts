import { describe, expect, it } from "vitest";
import {
  SNAPSHOT_SCHEMA_VERSION,
  applyCommand,
  countTotalResources,
  createSettlementState,
  deserializeSnapshot,
  serializeSnapshot,
  type SimCommand
} from "../src/index.js";

describe("deterministic resource transactions, crafting, and snapshots (W2-T1)", () => {
  it("conserves exact resource totals across transfers and rejects invalid/over-capacity moves atomically", () => {
    let state = createSettlementState({ seed: 101 });
    const initialTotals = countTotalResources(state);

    const joinRes = applyCommand(state, {
      commandId: "cmd-join-1",
      type: "join_player",
      actorId: "alice",
      handle: "Alice",
      role: "courier"
    });
    expect(joinRes.ok).toBe(true);
    state = joinRes.state;

    // Transfer timber from west-yard to alice (within actor carry limit)
    const takeRes = applyCommand(state, {
      commandId: "cmd-take-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "actor", id: "alice" },
      resource: "timber",
      amount: 4
    });
    expect(takeRes.ok).toBe(true);
    state = takeRes.state;
    expect(countTotalResources(state)).toEqual(initialTotals);
    expect(state.actors.alice?.inventory.timber).toBe(4);

    // Reject over-capacity transfer without mutating source or destination (actor cap is 10, carries 4)
    const overCap = applyCommand(state, {
      commandId: "cmd-overcap-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "actor", id: "alice" },
      resource: "stone",
      amount: 7
    });
    expect(overCap.ok).toBe(false);
    expect(overCap.errorCode).toBe("capacity_exceeded");
    expect(overCap.state).toEqual(state);
    expect(countTotalResources(overCap.state)).toEqual(initialTotals);

    // Reject insufficient stock transfer cleanly
    const underStock = applyCommand(state, {
      commandId: "cmd-understock-1",
      type: "transfer_resource",
      from: { kind: "actor", id: "alice" },
      to: { kind: "depot", id: "workshop" },
      resource: "stone",
      amount: 1
    });
    expect(underStock.ok).toBe(false);
    expect(underStock.errorCode).toBe("insufficient_stock");
    expect(underStock.state).toEqual(state);
  });

  it("is strictly idempotent on retried commandIds (no duplicate transfers or double crafting)", () => {
    let state = createSettlementState({ seed: 7 });
    state = applyCommand(state, {
      commandId: "join-bob",
      type: "join_player",
      actorId: "bob",
      handle: "Bob",
      role: "fabricator"
    }).state;

    const haulCmd: SimCommand = {
      commandId: "haul-timber-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "depot", id: "workshop" },
      resource: "timber",
      amount: 4
    };
    const first = applyCommand(state, haulCmd);
    expect(first.ok).toBe(true);
    expect(first.deduplicated).toBe(false);

    const retry = applyCommand(first.state, haulCmd);
    expect(retry.ok).toBe(true);
    expect(retry.deduplicated).toBe(true);
    expect(retry.state).toEqual(first.state);

    const craftCmd: SimCommand = {
      commandId: "craft-planks-1",
      type: "craft_recipe",
      actorId: "bob",
      depotId: "workshop",
      recipeId: "mill_planks"
    };
    const crafted = applyCommand(retry.state, craftCmd);
    expect(crafted.ok).toBe(true);
    expect(crafted.state.depots.workshop.inventory.planks).toBe(
      retry.state.depots.workshop.inventory.planks + 2
    );
    expect(crafted.state.depots.workshop.inventory.timber).toBe(
      retry.state.depots.workshop.inventory.timber - 2
    );

    const craftRetry = applyCommand(crafted.state, craftCmd);
    expect(craftRetry.ok).toBe(true);
    expect(craftRetry.deduplicated).toBe(true);
    expect(craftRetry.state).toEqual(crafted.state);
  });

  it("reclaims carried items from a disconnected actor to west-yard without loss or duplication", () => {
    let state = createSettlementState({ seed: 12 });
    const initialTotals = countTotalResources(state);

    state = applyCommand(state, {
      commandId: "join-c1",
      type: "join_player",
      actorId: "c1",
      handle: "Cara",
      role: "courier"
    }).state;
    state = applyCommand(state, {
      commandId: "pickup-c1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "actor", id: "c1" },
      resource: "timber",
      amount: 5
    }).state;

    // Cannot reclaim while still connected
    const whileConnected = applyCommand(state, {
      commandId: "reclaim-connected",
      type: "reclaim_disconnected_inventory",
      actorId: "c1",
      targetDepotId: "west-yard"
    });
    expect(whileConnected.ok).toBe(false);
    expect(whileConnected.errorCode).toBe("actor_still_connected");

    state = applyCommand(state, {
      commandId: "disconnect-c1",
      type: "set_connection",
      actorId: "c1",
      connected: false
    }).state;

    const reclaimed = applyCommand(state, {
      commandId: "reclaim-after-dc",
      type: "reclaim_disconnected_inventory",
      actorId: "c1",
      targetDepotId: "west-yard"
    });
    expect(reclaimed.ok).toBe(true);
    expect(reclaimed.state.actors.c1?.inventory.timber).toBe(0);
    expect(countTotalResources(reclaimed.state)).toEqual(initialTotals);
  });

  it("round-trips versioned deterministic snapshots losslessly and rejects unsupported schemas", () => {
    let state = createSettlementState({ seed: 55 });
    state = applyCommand(state, {
      commandId: "join-1",
      type: "join_player",
      actorId: "p1",
      handle: "P1",
      role: "fabricator"
    }).state;
    state = applyCommand(state, {
      commandId: "move-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "depot", id: "workshop" },
      resource: "timber",
      amount: 2
    }).state;
    state = applyCommand(state, {
      commandId: "craft-1",
      type: "craft_recipe",
      actorId: "p1",
      depotId: "workshop",
      recipeId: "weave_rope"
    }).state;

    const raw = serializeSnapshot(state);
    const parsed = deserializeSnapshot(raw);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) throw new Error(parsed.error);
    expect(parsed.snapshot.schemaVersion).toBe(SNAPSHOT_SCHEMA_VERSION);
    expect(parsed.snapshot.seed).toBe(55);
    expect(parsed.snapshot.state).toEqual(state);

    // Subsequent commands execute identically on reloaded state
    const nextCmd: SimCommand = {
      commandId: "craft-1", // idempotency ledger must survive reload!
      type: "craft_recipe",
      actorId: "p1",
      depotId: "workshop",
      recipeId: "weave_rope"
    };
    const rOriginal = applyCommand(state, nextCmd);
    const rReloaded = applyCommand(parsed.snapshot.state, nextCmd);
    expect(rReloaded).toEqual(rOriginal);
    expect(rReloaded.deduplicated).toBe(true);

    // Reject incompatible schema version and corrupt JSON cleanly
    const badVersion = JSON.stringify({ ...JSON.parse(raw), schemaVersion: 999 });
    const badRes = deserializeSnapshot(badVersion);
    expect(badRes.ok).toBe(false);

    const corruptRes = deserializeSnapshot("{not-json");
    expect(corruptRes.ok).toBe(false);
  });

  it("rejects a reused commandId whose payload differs instead of silently dropping the new command", () => {
    let state = createSettlementState({ seed: 3 });
    const first = applyCommand(state, {
      commandId: "haul-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "depot", id: "workshop" },
      resource: "timber",
      amount: 2
    });
    expect(first.ok).toBe(true);
    state = first.state;

    const conflicting = applyCommand(state, {
      commandId: "haul-1",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "depot", id: "bridgehead" },
      resource: "stone",
      amount: 3
    });
    expect(conflicting.ok).toBe(false);
    expect(conflicting.deduplicated).toBe(false);
    expect(conflicting.errorCode).toBe("command_id_conflict");
    expect(conflicting.state).toEqual(state);

    // Same payload with keys in another order is still the same command.
    const sameReordered = applyCommand(state, {
      amount: 2,
      resource: "timber",
      to: { id: "workshop", kind: "depot" },
      from: { id: "west-yard", kind: "depot" },
      type: "transfer_resource",
      commandId: "haul-1"
    });
    expect(sameReordered.ok).toBe(true);
    expect(sameReordered.deduplicated).toBe(true);
    expect(sameReordered.state).toEqual(state);
  });

  it("refuses transfers and crafting by a disconnected actor so reclaim cannot race them", () => {
    let state = createSettlementState({ seed: 4 });
    const initialTotals = countTotalResources(state);
    state = applyCommand(state, { commandId: "j", type: "join_player", actorId: "d1", handle: "Dee", role: "fabricator" }).state;
    state = applyCommand(state, {
      commandId: "pick",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "actor", id: "d1" },
      resource: "timber",
      amount: 4
    }).state;
    state = applyCommand(state, { commandId: "dc", type: "set_connection", actorId: "d1", connected: false }).state;

    const drop = applyCommand(state, {
      commandId: "drop-after-dc",
      type: "transfer_resource",
      from: { kind: "actor", id: "d1" },
      to: { kind: "depot", id: "workshop" },
      resource: "timber",
      amount: 4
    });
    expect(drop.ok).toBe(false);
    expect(drop.errorCode).toBe("actor_disconnected");
    expect(drop.state).toEqual(state);

    const give = applyCommand(state, {
      commandId: "give-after-dc",
      type: "transfer_resource",
      from: { kind: "depot", id: "west-yard" },
      to: { kind: "actor", id: "d1" },
      resource: "stone",
      amount: 1
    });
    expect(give.ok).toBe(false);
    expect(give.errorCode).toBe("actor_disconnected");

    const craft = applyCommand(state, {
      commandId: "craft-after-dc",
      type: "craft_recipe",
      actorId: "d1",
      depotId: "workshop",
      recipeId: "mill_planks"
    });
    expect(craft.ok).toBe(false);
    expect(craft.errorCode).toBe("actor_disconnected");

    const reclaimed = applyCommand(state, {
      commandId: "reclaim",
      type: "reclaim_disconnected_inventory",
      actorId: "d1",
      targetDepotId: "west-yard"
    });
    expect(reclaimed.ok).toBe(true);
    expect(countTotalResources(reclaimed.state)).toEqual(initialTotals);
  });
});

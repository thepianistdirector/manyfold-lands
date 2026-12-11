# Riverside First Session Design Specification (W1-T1)

> **Status:** Design specification (`W1-T1`). This document defines the target 45-minute cooperative riverside bridge session and a reproducible paper playtest protocol. No live human playtest observations are claimed here; human playtest evidence will be recorded separately under [ML-Q101](../plan/quarter-1.md).

## 1. Premise & Visible Shared Problem

Players arrive on the west bank of a fast river at **Riverside Crossing**. Food stores and raw supplies are stranded on the west bank while fertile fields and trade carts wait on the east bank. The settlement needs a **6-segment timber-and-stone bridge** before the crossing opens.

- **Target session:** ~45 minutes, 16–32 concurrent players (also completable by 1–6 players during early playtests via role hot-swap).
- **Visible shared outcome:** Each completed bridge segment visibly extends across the river. When segment 6 finishes, the crossing opens, a world-history landmark entry records all contributing handles, and returning players see the completed bridge.

## 2. Three Interdependent Roles

Every role has a useful action reachable in **under 5 minutes** without grinding prerequisites:

| Role | Immediate Action (<5 min) | Core Responsibility | Depends On |
|---|---|---|---|
| **Builder** | Place initial stone footing on Pier 1 using starter bank stockpile. | Construct and repair bridge segments, anchor piers, inspect placement requirements. | Planks and rope delivered to bridgehead depot. |
| **Courier** | Haul timber and stone from the west-bank yard to the workshop and bridgehead. | Move bulk materials between gathering yards, workshop, and bridgehead depots without loss. | Fabricated planks/rope ready at workshop; builder requests at bridgehead. |
| **Fabricator** | Mill starter timber into planks and weave rope at the riverside workshop. | Transform raw timber into planks and timber into binding rope; craft emergency barricades. | Raw timber hauled by couriers; clear bridgehead demand cues. |

## 3. Session Arc (Minutes 5, 15, and 45)

### Minute 0–5: Arrival & First Useful Action
- **Onboarding:** Player spawns at the West Bank Camp facing the broken river crossing with a single-line role selector (`Builder`, `Courier`, `Fabricator`) and one live hint pointing to the nearest needed action.
- **Starter stockpile:** The camp begins with starter `timber`, `stone`, `planks`, and `rope` (see exact depot counts in Section 5) so **every role can complete at least one meaningful action within 2 minutes**—zero empty-hands waiting.
- **Checkpoint 5 min:** Pier 1 is visibly under construction; workshop has produced first planks/rope; at least one courier handoff reached the bridgehead.

### Minute 5–15: Supply Loop & Coordination Friction
- **Decision point:** Players choose whether to rush planks for spans or stockpile stone/rope for deeper mid-river piers (which require stone + planks + rope).
- **Readable bottlenecks:** Depots show exact remaining counts per segment (`Needs: 4 planks, 2 stone, 2 rope`) so players coordinate visually rather than typing spreadsheets in chat.
- **Checkpoint 15 min:** Segments 1–2 are built; players naturally negotiate priorities when a depot runs low.

### Minute 15–45: Mid-River Push, Recovery & Opening the Crossing
- **Shared escalation:** Mid-river piers require higher coordinated deliveries and optional light cooperative reinforcement against a river surge (Year-1 defense hook).
- **Failure recovery:** Invalid placement explains why (e.g., "Requires adjacent completed pier" or "Missing 2 rope") and leaves every material intact in the actor's inventory or bridgehead depot.
- **Checkpoint 45 min:** Segment 6 completes -> **Crossing Opened** banner + persistent World History entry listing landmark name, tick/timestamp, and contributor handles.

## 4. Missing-Role & Disconnect Recovery

Cooperation must never trap a player in a chore or soft-lock the bridge:

1. **Role hot-swap at camp:** Any player can switch roles at the West Bank Camp in one action (with a short cooldown only to avoid accidental double-clicks), ensuring a 1–2 player or lopsided group can cover a missing Fabricator, Courier, or Builder.
2. **Disconnect safety:** If a player disconnects while carrying materials, their inventory remains persisted to their actor slot for reconnect recovery; after an idle grace window (configurable, default 120 seconds), unplaced bridge-bound materials can be safely returned to the West Yard via an authoritative atomic transfer (zero duplication, zero silent loss).
3. **Reconnect recovery:** Reconnecting restores the player's role, authoritative inventory, current bridge progress, and world history snapshot cleanly.

## 5. Reproducible Paper Playtest Protocol (W1-T1 / W1-T2)

To validate this design reproducibly before live multiplayer sessions, fix these exact parameters:

- **Starter stockpiles:** West-bank yard (`timber: 24`, `stone: 24`), Workshop (`timber: 4`, `planks: 2`), Bridgehead (`stone: 4`, `planks: 4`, `rope: 2`). Total starter pool: `timber: 28`, `stone: 28`, `planks: 6`, `rope: 2`.
- **Crafting yields (1 action each):**
  - `mill_planks`: `2 timber -> 2 planks`
  - `weave_rope`: `1 timber -> 2 rope`
- **Bridge segment costs (6 segments total, built sequentially 1 -> 6):**
  - Bank segments (1 and 6): `2 stone, 2 planks, 1 rope` each.
  - Mid-river segments (2, 3, 4, and 5): `2 stone, 4 planks, 2 rope` each.
  - Total bridge materials required: `12 stone, 20 planks, 10 rope`.
- **Turn pacing & checkpoints:** Each player takes **1 role action** (haul up to 6 items between two depots, craft 1 recipe, contribute available needed materials from Bridgehead to the active segment, or hot-swap role at camp) per **2.5-minute turn**:
  - **Minute 5** = end of Turn 2 (2 actions per player).
  - **Minute 15** = end of Turn 6 (6 actions per player).
  - **Minute 45** = end of Turn 18 (18 actions per player).

**Procedure:**
1. **Run A (Full 3-role team — 1 Builder, 1 Courier, 1 Fabricator):** Walk Turns 1–18 with the fixed stockpiles, yields, and segment costs above. At minutes 5 (Turn 2), 15 (Turn 6), and 45 (Turn 18), record each role's next useful action, any idle turn or stall, and bridge progress.
2. **Run B (Missing-role & disconnect stress test):** Start with the same 3-role team, remove the Fabricator after Turn 3 (minute 7.5), and simulate the Courier disconnecting while carrying `4 timber` on Turn 6 (minute 15.0), leaving 1 surviving player. Verify camp role hot-swap and authoritative depot return allow the surviving player to keep advancing the bridge without soft-locking or losing/duplicating items.
3. **Evidence rule:** Record setup, exact turn log, stalls, recovery, and `PASS / FAIL / NOT RUN` per criterion in [`docs/work/W1-T1/acceptance.md`](../work/W1-T1/acceptance.md), explicitly distinguishing paper/synthetic walkthroughs from live human playtests.

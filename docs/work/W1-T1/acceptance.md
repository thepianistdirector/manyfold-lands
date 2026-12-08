# W1-T1 Acceptance Evidence — Paper Playtest Walkthroughs

> **Evidence classification:** **Paper / synthetic walkthroughs only** (author-executed against the fixed rules in [`docs/design/riverside-first-session.md`](../../design/riverside-first-session.md)). No live human playtests have been run yet; human participant sessions remain tracked under `W1-T2` and `W3-T2`.

## Fixed Setup & Parameters

- **Starter stock:** West Yard (`24 timber, 24 stone`), Workshop (`4 timber, 2 planks`), Bridgehead (`4 stone, 4 planks, 2 rope`).
- **Crafting yields (1 action/player/turn, 1 turn = 2.5 min):** `mill_planks` (`2 timber -> 2 planks`), `weave_rope` (`1 timber -> 2 rope`).
- **Haul limit (1 action):** Up to 6 items between two depots.
- **Bridge segment costs:** Segments 1 & 6 (`2 stone, 2 planks, 1 rope`); Segments 2–5 (`2 stone, 4 planks, 2 rope`). Total needed: `12 stone, 20 planks, 10 rope`.
- **Exact checkpoints:** Minute 5 = Turn 2 (`2 * 2.5m`), Minute 15 = Turn 6 (`6 * 2.5m`), Minute 45 = Turn 18 (`18 * 2.5m`).

---

## Run A — Full 3-Role Team (Builder, Courier, Fabricator)

### Turn Log (1 action per player per turn)

| Turn (Min) | Builder | Courier | Fabricator | Bridge Progress |
|---|---|---|---|---|
| **T1 (2.5m)** | Build S1 (`2s,2p,1r`) → **S1 DONE** | Haul `6 timber` WY→WS | `mill_planks` (`2t→2p`) | 1/6 complete |
| **T2 (5.0m)** | Build S2 (`2s,2p,1r`) | Haul `4 stone` WY→BH | `weave_rope` (`1t→2r`) | 1/6 complete; S2 partial |
| **T3 (7.5m)** | Wait (BH planks/rope empty) | Haul `4 planks, 2 rope` WS→BH | `mill_planks` (`2t→2p`) | 1/6 complete |
| **T4 (10.0m)** | Build S2 (`2p,1r`) → **S2 DONE** | Haul `6 timber` WY→WS | `weave_rope` (`1t→2r`) | 2/6 complete |
| **T5 (12.5m)** | Build S3 (`2s,2p,1r`) | Haul `2 planks, 2 rope` WS→BH | `mill_planks` (`2t→2p`) | 2/6 complete; S3 partial |
| **T6 (15.0m)** | Build S3 (`2p,1r`) → **S3 DONE** | Haul `4 stone` WY→BH | `mill_planks` (`2t→2p`) | 3/6 complete |
| **T7 (17.5m)** | Build S4 (`2s,1r`) | Haul `4 planks` WS→BH | `weave_rope` (`1t→2r`) | 3/6 complete; S4 partial |
| **T8 (20.0m)** | Build S4 (`4p`) | Haul `6 timber` WY→WS | `mill_planks` (`2t→2p`) | 3/6 complete; S4 needs `1r` |
| **T9 (22.5m)** | Wait (needs `1r` at BH) | Haul `2 planks, 2 rope` WS→BH | `mill_planks` (`2t→2p`) | 3/6 complete |
| **T10 (25.0m)** | Build S4 (`1r`) → **S4 DONE** | Haul `2 planks` WS→BH | `weave_rope` (`1t→2r`) | 4/6 complete |
| **T11 (27.5m)** | Build S5 (`2s,4p,1r`) | Haul `2 rope` WS→BH | `mill_planks` (`2t→2p`) | 4/6 complete; S5 needs `1r` |
| **T12 (30.0m)** | Build S5 (`1r`) → **S5 DONE** | Haul `2 planks` WS→BH | `mill_planks` (`2t→2p`) | 5/6 complete |
| **T13 (32.5m)** | Build S6 (`2s,2p,1r`) → **S6 DONE (Crossing Opened)** | Surplus / inspect landmark | Surplus / inspect landmark | **6/6 complete** |
| **T14–T18 (35.0m–45.0m)** | Inspect landmark (no material action) | Inspect landmark (no material action) | Inspect landmark (no material action) | **6/6 complete**; inventories unchanged: WY(`6t,16s`), WS(`2t,2p`), BH(empty) |

### Run A Checkpoint Summary

| Checkpoint | Completed / Active Bridge | Next Useful Action per Role | Stalls Observed & Recovery |
|---|---|---|---|
| **Minute 5 (T2)** | S1 **completed**; S2 started (`2s, 2p, 1r`). Depots: WS (`7t, 4p, 2r`), BH (`4s`). | **Builder:** Place remaining `2p, 1r` on S2 once delivered.<br>**Courier:** Haul `4p, 2r` WS→BH.<br>**Fabricator:** Mill `2t→2p` at Workshop. | **No stall.** Every role completed a concrete action on T1 (2.5m) without grinding. |
| **Minute 15 (T6)** | S1–S3 **completed**. Depots: WS (`6t, 4p`), BH (`6s, 1r`). | **Builder:** Lay S4 stone/rope footing.<br>**Courier:** Haul `4p` WS→BH.<br>**Fabricator:** Weave `1t→2r`. | **1-turn Builder wait on T3** while first Workshop batch was hauled; Courier delivered `4p, 2r` WS→BH on T3; Builder used it on T4 to finish S2 while Courier hauled timber WY→WS. |
| **Minute 45 (T18)** | S1–S6 **completed at T13 (32.5m)**; **Crossing Opened** logged with all 3 handles. | Inspect completed crossing and surplus (`6t, 16s` in WY, `2t, 2p` in WS). | **No soft-lock.** 5 turns (12.5m) of margin remain inside the 45-minute window. |

---

## Run B — Missing Role & Mid-Transfer Disconnect Stress Test

Same setup as Run A, with two injected failures (leaving **1 surviving player** from Turn 7 onward):
1. **Failure 1 (after T3 / 7.5m):** Fabricator leaves permanently.
2. **Failure 2 (on T6 / 15.0m):** Courier picks up `4 timber` from West Yard and disconnects permanently.

### Turn Log (1 action per active player per turn)

| Turn (Min) | Player 1 (starts Builder) | Courier | Fabricator | System / Bridge State |
|---|---|---|---|---|
| **T1 (2.5m)** | Build S1 (`2s,2p,1r`) → **S1 DONE** | Haul `6 timber` WY→WS | `mill_planks` | 1/6 complete |
| **T2 (5.0m)** | Build S2 (`2s,2p,1r`) | Haul `4 stone` WY→BH | `weave_rope` | 1/6 complete; WS(`7t,4p,2r`), BH(`4s`) |
| **T3 (7.5m)** | Wait | Haul `4p, 2r` WS→BH | `mill_planks` | **Fabricator leaves after T3** |
| **T4 (10.0m)** | Build S2 (`2p,1r`) → **S2 DONE** | Haul `2p` WS→BH | *(absent)* | 2/6 complete; BH(`4s,4p,1r`) |
| **T5 (12.5m)** | Hot-swap → **Fabricator** | Haul `6 timber` WY→WS | *(absent)* | WS(`11t`) |
| **T6 (15.0m)** | `weave_rope` (`1t→2r`) | Pick up `4t` from WY & **disconnects** | *(absent)* | 2/6 complete; WS(`10t,2r`), BH(`4s,4p,1r`), WY(`8t,20s`) |
| **T7 (17.5m)** | `mill_planks` (`2t→2p`) | *(disconnected)* | *(absent)* | **Reclaim timeout:** `4t` returned atomically to WY (`WY: 12t, 20s`); zero loss/duplication |
| **T8 (20.0m)** | `mill_planks` (`2t→2p`) | *(disconnected)* | *(absent)* | WS(`6t,4p,2r`) |
| **T9 (22.5m)** | `weave_rope` (`1t→2r`) | *(disconnected)* | *(absent)* | WS(`5t,4p,4r`) |
| **T10 (25.0m)** | Hot-swap → **Courier** | *(disconnected)* | *(absent)* | Solo survivor shifts to hauling |
| **T11 (27.5m)** | Haul `4p, 2r` WS→BH | *(disconnected)* | *(absent)* | BH(`4s,8p,3r`) |
| **T12 (30.0m)** | Haul `4 stone` WY→BH | *(disconnected)* | *(absent)* | BH(`8s,8p,3r`), WY(`12t,16s`) |
| **T13 (32.5m)** | Hot-swap → **Builder** | *(disconnected)* | *(absent)* | Solo survivor shifts to building |
| **T14 (35.0m)** | Build S3 (`2s,4p,2r`) → **S3 DONE** | *(disconnected)* | *(absent)* | 3/6 complete |
| **T15 (37.5m)** | Build S4 (`2s,4p,1r`) | *(disconnected)* | *(absent)* | 3/6 complete; S4 needs `1r` |
| **T16 (40.0m)** | Hot-swap → **Courier** | *(disconnected)* | *(absent)* | Ready to fetch remaining rope |
| **T17 (42.5m)** | Haul `2 rope` WS→BH | *(disconnected)* | *(absent)* | BH(`4s,2r`), WS(`5t`) |
| **T18 (45.0m)** | Hot-swap → **Builder** | *(disconnected)* | *(absent)* | Ready to complete S4 on T19; all materials intact |

### Run B Checkpoint Summary

| Checkpoint | State & Injected Event | Next Useful Action & Recovery | Stalls Observed & Outcome |
|---|---|---|---|
| **Minute 5 (T2)** | Identical to Run A; S1 completed, S2 started. | All 3 roles active without grinding. | **No stall.** |
| **Minute 15 (T6)** | S1–S2 completed; Fabricator absent since T3; Player 1 swapped to Fabricator on T5 and wove rope on T6; Courier disconnected on T6 holding `4 timber`. | **Player 1 (Fabricator):** Mill planks on T7–T8 while system reclaim returns the Courier's `4 timber` to West Yard. | **1-turn role-switch overhead on T5** when Fabricator left; camp hot-swap unblocked crafting immediately. |
| **Minute 45 (T18)** | S1–S3 **completed**, S4 at `2s, 4p, 1r` with `2 rope` staged at Bridgehead and Player 1 back in Builder role; remaining pool (`WS: 5t`, `BH: 4s, 2r`, `WY: 12t, 16s`) covers S4–S6 completely. | **Player 1 (Builder):** Complete S4 on T19, then continue S5–S6 via camp hot-swap (or faster if another player joins). | **No soft-lock and zero material loss/duplication.** Solo recovery is slower than a 3-role team, as expected, but remains continuously playable and recoverable. |

---

## Criterion-by-Criterion Summary

| Criterion | Status | Evidence |
|---|---|---|
| Map the first 5, 15, and 45 minutes with player decisions and failure recovery. | **PASS (paper)** | Mapped in [`docs/design/riverside-first-session.md`](../../design/riverside-first-session.md) and traced turn-by-turn at exact checkpoints T2 (5.0m), T6 (15.0m), and T18 (45.0m) in Runs A and B above. |
| A paper playtest identifies a useful action for each role without grinding prerequisites. | **PASS (paper)** | Run A T1–T2 verifies immediate non-grinding actions for Builder, Courier, and Fabricator within 5 minutes; Run B verifies missing-role and mid-transfer disconnect recovery with strictly 1 action per player per turn. |
| Live human participant playtest (`W1-T2` / `W3-T2`). | **NOT RUN** | Out of scope for paper walkthrough `W1-T1`; requires live human participants. |

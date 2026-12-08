# W1-T1 Acceptance Evidence — Paper Playtest Walkthroughs

> **Evidence classification:** **Paper / synthetic walkthroughs only** (author-executed against the fixed rules in [`docs/design/riverside-first-session.md`](../../design/riverside-first-session.md)). No live human playtests have been run yet; human participant sessions remain tracked under `W1-T2` and `W3-T2`.

## Fixed Setup & Parameters

- **Starter stock:** West Yard (`24 timber, 24 stone`), Workshop (`4 timber, 2 planks`), Bridgehead (`4 stone, 4 planks, 2 rope`).
- **Crafting yields (1 turn = 3 min):** `mill_planks` (`2 timber -> 2 planks`), `weave_rope` (`1 timber -> 2 rope`).
- **Bridge segment costs:** Segments 1 & 6 (`2 stone, 2 planks, 1 rope`); Segments 2–5 (`2 stone, 4 planks, 2 rope`). Total needed: `12 stone, 20 planks, 10 rope`.
- **Checkpoints:** Minute 5 (Turn 2), Minute 15 (Turn 5), Minute 45 (Turn 15).

---

## Run A — Full 3-Role Team (Builder, Courier, Fabricator)

| Checkpoint | Completed / Active Bridge | Next Useful Action per Role | Stalls Observed & Recovery |
|---|---|---|---|
| **Minute 5 (Turn 2)** | Segment 1 **completed** (`2 stone, 2 planks, 1 rope` from starter bridgehead); Segment 2 unlocked (`2 stone, 2 planks, 1 rope` already placed from remaining starter bridgehead). | **Builder:** Place remaining `2 planks, 1 rope` on Segment 2 once delivered.<br>**Courier:** Haul finished `4 planks, 2 rope` from Workshop to Bridgehead.<br>**Fabricator:** Mill `2 timber -> 2 planks` using incoming West Yard timber. | **No stall.** All 3 roles performed a concrete non-grinding action on Turn 1 (<3 min) thanks to starter stock at Bridgehead and Workshop. |
| **Minute 15 (Turn 5)** | Segments 1–2 **completed**; Segment 3 in progress (`2 stone, 2 planks, 1 rope` placed). | **Builder:** Finish Segment 3 (`2 planks, 1 rope`) as Workshop batch arrives.<br>**Courier:** Run `6 timber` from West Yard to Workshop, then return `4 planks, 2 rope` to Bridgehead.<br>**Fabricator:** Alternate `mill_planks` and `weave_rope` to match Bridgehead demand counter. | **Minor bottleneck observed on Turn 4:** Builder waited 1 turn for `2 planks` while Courier was hauling stone. **Recovery:** Courier prioritized Workshop-to-Bridgehead plank/rope bundle (up to 6 items/trip) while Builder pre-staged stone on Segment 3. |
| **Minute 45 (Turn 15)** | Segments 1–6 **completed** on Turn 13 (~minute 39); **Crossing Opened** logged with all 3 handles (`Builder`, `Courier`, `Fabricator`). | All roles inspect completed bridge landmark and remaining surplus (`4 timber, 16 stone` in West Yard). | **No soft-lock.** 2 turns (~6 min) of slack remain inside the 45-minute budget for coordination overhead or light repairs. |

---

## Run B — Missing Role & Mid-Transfer Disconnect Stress Test

Same setup as Run A, with two injected failures:
1. **Failure 1 (Minute 9 / Turn 3):** Fabricator leaves the session permanently.
2. **Failure 2 (Minute 18 / Turn 6):** Courier disconnects while carrying `4 timber` from West Yard to Workshop.

| Checkpoint | State & Injected Event | Next Useful Action & Recovery | Stalls Observed & Outcome |
|---|---|---|---|
| **Minute 5 (Turn 2)** | Identical to Run A; Segment 1 completed, Segment 2 started. | All 3 roles active without grinding. | **No stall.** |
| **Minute 15 (Turn 5)** | Fabricator absent since Turn 3; Workshop planks ran dry on Turn 4. | **Builder** hot-swaps to **Fabricator** at West Bank Camp on Turn 4 (1 action) and crafts `mill_planks` + `weave_rope` on Turn 5.<br>**Courier** keeps hauling timber from West Yard and finished planks/rope to Bridgehead. | **1-turn stall on Turn 4** when Workshop emptied. **Recovery:** Camp role hot-swap unblocked fabrication immediately without resetting progress or requiring a third player. |
| **Minute 45 (Turn 15)** | On Turn 6 (~minute 18), Courier disconnected holding `4 timber`. After the 120s idle grace window (Turn 7), authoritative `reclaim_disconnected_inventory` returned the exact `4 timber` to West Yard (total resource count conserved; zero duplication). Remaining player alternated Fabricator -> Courier -> Builder via camp hot-swap. | Segments 1–4 completed by Turn 15; Segments 5–6 remain buildable with full materials intact (projected completion Turn 20 for a solo survivor, or Turn 15 if a 2nd player stays). | **No soft-lock and zero material loss.** Even losing 2 of 3 players leaves all carried materials recoverable and every remaining segment completable. |

---

## Criterion-by-Criterion Summary

| Criterion | Status | Evidence |
|---|---|---|
| Map the first 5, 15, and 45 minutes with player decisions and failure recovery. | **PASS (paper)** | Mapped in [`docs/design/riverside-first-session.md`](../../design/riverside-first-session.md) and walked through at Turns 2, 5, and 15 in Runs A and B above. |
| A paper playtest identifies a useful action for each role without grinding prerequisites. | **PASS (paper)** | Run A Turn 1–2 verifies immediate useful actions for Builder, Courier, and Fabricator in <5 minutes using starter stockpiles; Run B verifies missing-role and disconnect recovery without soft-lock. |
| Live human participant playtest (`W1-T2` / `W3-T2`). | **NOT RUN** | Out of scope for paper walkthrough `W1-T1`; requires live human participants. |

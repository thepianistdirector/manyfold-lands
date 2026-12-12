# Progress

Verified repository state for **Manyfold Lands**. Only merged or directly verified work is marked complete.

## Current Stage

**Pre-v0.1 launch readiness & Q1 foundation** (tracking issue: [#1](https://github.com/thepianistdirector/manyfold-lands/issues/1)).

## Verified Milestones

- **2026-12-08 — Owner direction & 12-month ambition aligned:** Recorded Lucas's decisions on the zero-install 2D/isometric TypeScript browser game + authoritative WebSocket server, 16–32 player persistent region, v0.1 45-minute bridge session proof, Year-1 light cooperative settlement defense, and the aggressive 12-month quarterly roadmap directive.
- **2026-12-08 — T1 merged ([#2](https://github.com/thepianistdirector/manyfold-lands/pull/2), `c5710e2`):** Added `AGENTS.md`, `PROGRESS.md`, `BLOCKERS.md`, `.github/review-models.json`, and merge-gated `.github/workflows/ci.yml`; updated `README.md`, `ROADMAP.md`, and `CONTRIBUTING.md`; stripped leading whitespace from `LICENSE` while keeping AGPL-3.0 intact (GitHub detects `AGPL-3.0`).
- **2026-12-08 — T2 merged ([#15](https://github.com/thepianistdirector/manyfold-lands/pull/15), `0533ded`):** Upgraded `ROADMAP.md`, `README.md`, and `AGENTS.md` to the full 12-month Q1–Q4 civilization-engine arc; published 12 scoped quests (`ML-Q01`–`ML-Q12`) in `tanduna/quests.json` linked to GitHub issues [#3](https://github.com/thepianistdirector/manyfold-lands/issues/3)–[#14](https://github.com/thepianistdirector/manyfold-lands/issues/14) with automated validator `scripts/validate-quests.mjs` on free GitHub-hosted `ubuntu-latest` CI.

- **2026-12-08 — T3 merged ([#16](https://github.com/thepianistdirector/manyfold-lands/pull/16), `735f67f`):** `pnpm` TypeScript workspace (`packages/sim`, `packages/server`, `packages/client`) with strict TypeScript, Vitest and a `workspace-checks` CI job on `ubuntu-latest`. Also the W1-T1 riverside first-session design (`docs/design/riverside-first-session.md`) and its paper walkthroughs (`docs/work/W1-T1/acceptance.md`), labeled as paper evidence and not live playtests. Approved by GPT-6.2 Astra and Opus 5.5 on the merged head.

- **2026-12-08 — Tanduna page synced (~15:05Z):** The `manyfold-lands` project story on tanduna.com now carries the same 12-month vision, the Q1–Q4 arc and links to this repository. The 12 quests from `tanduna/quests.json` were created as task drafts with the same acceptance criteria, scope and test commands. They await web publication review (see `BLOCKERS.md`).

- **2026-12-08 — Quarter 1 plan published on Tanduna (`tpub_fa993e71ac16778e61acb520c7cadf0f`):** One plan with six two-week waves (Dec 8 to Mar 1) and 52 quests (`ML-Q13`–`ML-Q64`; 9/9/9/9/8/8; 31 size S, 21 size M), each with a plain goal, acceptance criteria, allowed paths, one verify command and dependencies. The textual plan review passed with no blocking findings and 13 advisories, which become follow-up edits. The earlier riverside design wave (`ML-Q01`, `ML-Q02`, `tpub_52eb7e5645f11e075347a23ff149a5b7`) stays published. All 54 quests appear on https://tanduna.com/projects/manyfold-lands/roadmap. The project description was rewritten to read in 30 seconds. The long-term roadmap is in `tanduna/roadmap.json`, the quest list in `docs/plan/quarter-1.md`, the wanted wave grouping in `tanduna/quarter-plan.json`, and the project images in `docs/assets/tanduna/` (listed in `images.json`). On 2026-12-09 the long-term roadmap was saved on Tanduna from `tanduna/roadmap.json`, and the four images were uploaded from the repository by URL, with `cover.jpg` as the cover.

- **2026-12-09 — Quarter 1 re-planned on Tanduna (`tpub_79e1dfa74109fbe53a361c964850a6f9`):** The 54 published quests were replaced by one plan of 37 bigger quests (`ML-Q65`–`ML-Q101`) in the same six waves (5/4/6/7/8/7; 4 size S, 22 size M, 11 size L). 19 quests merge two or three earlier ones, 11 carry one over with corrected dependencies, and 7 are new: original riverside art, map pings, touch play, sound cues, host controls, an observer view and the first facilitated sessions with real newcomers. All 54 earlier quests (`ML-Q01`, `ML-Q02`, `ML-Q13`–`ML-Q64`) are closed on Tanduna as moved to the new plan; bridge damage and repair (`ML-Q25`) moves to the second quarter. The textual plan review passed with no blocking findings and four advisories. `tanduna/quarter-plan.json` and `docs/plan/quarter-1.md` now match the published plan, and the re-plan blocker is closed.

## Historical pause · December 8, 2026

Lucas limited this phase to the roadmap plus one foundation task (T3). The December 11 direction resumed development.

- **T4 (W2-T1 resource kernel), [#17](https://github.com/thepianistdirector/manyfold-lands/pull/17), closed unmerged.** Its branch `task/T4-resource-transaction-kernel` stays on GitHub. Astra's round-1 findings, listed in the PR, must be fixed before it can merge: safe-integer bounds, receipts for rejected commands, own-property lookups, snapshot `config` validation, and a stricter atomicity test.
- **T5 (W2-T2 bridge kit) and T6 (W3-T1 WebSocket server):** drafted on local branches only, never opened as PRs.

## December 11 audit

At `f11df6ff` the three packages passed six automated tests. No browser entry point or WebSocket server existed. The paper logs remain the only session evidence on that revision. The public board listed two ready quests, 35 waiting, none claimed and none complete. The saved baseline was `ccc3a25`. The four files changed since then concern planning only.

Follow [the six current waves](docs/plan/quarter-1.md) beginning with ML-Q65 and ML-Q69. The older 52-quest story and the twelve-entry catalog are historical. No draft counts as a landed milestone.

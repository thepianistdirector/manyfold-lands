# Progress

Verified repository state for **Manyfold Lands**. Only merged or directly verified work is marked complete.

## Current Stage

**Pre-v0.1 launch readiness & Q1 foundation** (tracking issue: [#1](https://github.com/thepianistdirector/manyfold-lands/issues/1)).

## Verified Milestones

- **2026-12-08 — Owner direction & 12-month ambition aligned:** Recorded Lucas's decisions on the zero-install 2D/isometric TypeScript browser game + authoritative WebSocket server, 16–32 player persistent region, v0.1 45-minute bridge session proof, Year-1 light cooperative settlement defense, and the aggressive 12-month quarterly roadmap directive.
- **2026-12-08 — T1 merged ([#2](https://github.com/thepianistdirector/manyfold-lands/pull/2), `c5710e2`):** Added `AGENTS.md`, `PROGRESS.md`, `BLOCKERS.md`, `.github/review-models.json`, and merge-gated `.github/workflows/ci.yml`; updated `README.md`, `ROADMAP.md`, and `CONTRIBUTING.md`; stripped leading whitespace from `LICENSE` while keeping AGPL-3.0 intact (GitHub detects `AGPL-3.0`).
- **2026-12-08 — T2 merged ([#15](https://github.com/thepianistdirector/manyfold-lands/pull/15), `0533ded`):** Upgraded `ROADMAP.md`, `README.md`, and `AGENTS.md` to the full 12-month Q1–Q4 civilization-engine arc; published 12 scoped quests (`ML-Q01`–`ML-Q12`) in `tanduna/quests.json` linked to GitHub issues [#3](https://github.com/thepianistdirector/manyfold-lands/issues/3)–[#14](https://github.com/thepianistdirector/manyfold-lands/issues/14) with automated validator `scripts/validate-quests.mjs` on free GitHub-hosted `ubuntu-latest` CI.

## In Progress

- **T3 — TypeScript `pnpm` workspace scaffold & W1-T1 riverside first-session design:** Initializing `packages/sim`, `packages/server`, `packages/client` with strict TypeScript, Vitest, CI `workspace-checks`, and `docs/design/riverside-first-session.md`.

## Next Up

1. **T4–T7:** Build Q1 v0.1 deterministic resource kernel, cooperative bridge kit, authoritative 16–32 player WebSocket server with reconnect recovery, and zero-install 2D/isometric browser client.
2. **T8:** Build Q2 Year-1 light cooperative settlement defense event and world history chronicle.

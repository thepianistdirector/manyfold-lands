# AGENTS.md — Manyfold Lands

Repository-level operating contract for coding agents and maintainers contributing to **Manyfold Lands**.

## Project Direction (Owner Decisions)

Recorded from Lucas (project owner) on 2026-12-08:

- **12-month north star & medium:** Zero-install 2D/isometric browser game built with TypeScript and an authoritative WebSocket server, supporting one persistent community region (16–32 concurrent players), playable world history, and a self-hostable region kit `(owner: 2026-12-08-manyfold-lands-manyfold-lands-north-star-284088)`.
- **First users & contributors:** Indie/OSS developers (and Tanduna agents) building cooperative simulation systems, plus small groups of Eco/Foxhole-style players testing 45-minute sessions directly in the browser `(owner: 2026-12-08-manyfold-lands-manyfold-lands-first-audience-2b0f36)`.
- **First release (v0.1) proof:** One playable ~45-minute cooperative riverside session featuring three interdependent roles (`builder`, `courier`, `fabricator`), duplication-free resource transactions, cooperative bridge construction, and clean reconnect recovery—where a newcomer understands a useful action in under 5 minutes `(owner: 2026-12-08-manyfold-lands-manyfold-lands-first-release-p-182c27)`.
- **Scope boundaries:** Keep all README non-promises (no pay-to-win, no NFTs, no speculative land market, no single global shard, no heavy 3D engine), while explicitly allowing light cooperative settlement defense/combat during Year 1 `(owner: 2026-12-08-manyfold-lands-manyfold-lands-out-of-scope-be44eb)`.

## Target Architecture & Stack

- **Monorepo:** `pnpm` workspace with strict TypeScript:
  - `packages/sim`: Pure, deterministic simulation kernel (inventories, atomic transfers, crafting, cooperative construction, world history log, light settlement defense threats, serialization/snapshots). Zero network or DOM dependencies.
  - `packages/server`: Authoritative WebSocket settlement server managing 16–32 player sessions, idempotent command handling, role hot-swap, and full reconnect state resync.
  - `packages/client`: Zero-install 2D/isometric HTML5 Canvas browser client with role-focused HUD, `<5 min` onboarding cues, bridge progress rendering, and reconnect UX.
- **License:** GNU AGPL-3.0 (`LICENSE`). All contributions must be compatible with AGPL-3.0.

## Domain Invariants

Always read and apply [`.agents/skills/manyfold-lands-validation/SKILL.md`](.agents/skills/manyfold-lands-validation/SKILL.md):

1. **Authoritative simulation separation:** Keep deterministic world state (`packages/sim`) isolated from networking (`packages/server`) and rendering (`packages/client`).
2. **Conservation & idempotency:** Resource transfers, crafting, and construction contributions must be atomic and idempotent. Retried, interrupted, or reconnected commands must never duplicate or silently destroy items.
3. **Cooperative safety:** Multi-builder placement and repair must avoid conflicting ownership or double spending. Refused placements must explain why and leave materials recoverable.
4. **Deterministic persistence:** Snapshots retain seed, tick/event sequence, and schema version so reloaded state matches identically.
5. **Honest playtest & scale evidence:** Report simulated clients separately from live human players. Never extrapolate a single-region benchmark into a global-scale claim.

## Working Contract & Hygiene

- One scoped task per branch, worktree, and PR. Keep diffs small and reviewable.
- Write a failing acceptance test or check first (`red -> green`) before implementing a change.
- Run heavy commands (builds, test suites, browser automation) in GitHub Actions CI or on a Linux build box—never stack heavy builds on a developer laptop.
- Never commit secrets, credentials, paid API keys, or unverified claims. No spend or external purchases without explicit owner approval.
- Write code, docs, and commit messages in English.
- Keep `PROGRESS.md` current when milestones land, and record owner-only decisions or dependencies in `BLOCKERS.md`.

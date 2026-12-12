# AGENTS.md — Manyfold Lands

Repository-level operating contract for coding agents and maintainers contributing to **Manyfold Lands**.

## Project Direction & 12-Month Ambition (Owner Decisions)

Recorded from Lucas (project owner) on 2026-12-08:

- **12-month north star & medium:** Zero-install 2D/isometric browser game built with TypeScript and an authoritative WebSocket server, supporting one persistent community region (16–32 concurrent players), playable world history, and a self-hostable region kit `(owner: 2026-12-08-manyfold-lands-manyfold-lands-north-star-284088)`.
- **Purpose & aggressive 12-month bar:** Chase a concrete, complete Q1–Q4 civilization-engine arc—from a playable 45-minute riverside bridge in Q1 to living town economy + cooperative defense in Q2, a one-command self-hostable Region & Content Kit in Q3, and open accessible community seasons with exportable World Chronicles in Q4—with every small Tanduna quest clearly laddering up to that vision `(owner: 2026-12-08-manyfold-lands-manyfold-lands-ambition-direct-401d5f)`.
- **First users & contributors:** Indie/OSS developers (and Tanduna agents) building cooperative simulation systems, plus small groups of Eco/Foxhole-style players testing 45-minute sessions directly in the browser `(owner: 2026-12-08-manyfold-lands-manyfold-lands-first-audience-2b0f36)`.
- **First release (v0.1) proof:** One playable ~45-minute cooperative riverside session featuring three interdependent roles (`builder`, `courier`, `fabricator`), duplication-free resource transactions, cooperative bridge construction, and clean reconnect recovery—where a newcomer understands a useful action in under 5 minutes `(owner: 2026-12-08-manyfold-lands-manyfold-lands-first-release-p-182c27)`.
- **Scope boundaries:** Keep all README non-promises (no pay-to-win, no NFTs, no speculative land market, no single global shard, no heavy 3D engine), while explicitly allowing light cooperative settlement defense/combat during Year 1 `(owner: 2026-12-08-manyfold-lands-manyfold-lands-out-of-scope-be44eb)`.
- **Public-repo CI policy:** Because `manyfold-lands` is a public GitHub repository, run GitHub Actions builds and tests on GitHub's free hosted `ubuntu-latest` runners (not InstaBox) on pull requests and `main` pushes, and run heavy builds/tests in CI or on a Linux build box rather than on a developer Mac `(owner: 2026-12-08-manyfold-lands-infra-instabox-starts-efficien-6e460c)`.

## Target Architecture & Stack

- **Monorepo:** `pnpm` workspace with strict TypeScript:
  - `packages/sim`: Pure, deterministic simulation kernel (inventories, atomic transfers, crafting, cooperative construction, world history chronicle, light cooperative settlement defense threats, versioned region/content packs, serialization/snapshots). Zero network or DOM dependencies.
  - `packages/server`: Authoritative WebSocket settlement server managing 16–32 player sessions, idempotent command handling, role hot-swap, reconnect state resync, and regional benchmark/backup tooling.
  - `packages/client`: Zero-install 2D/isometric HTML5 Canvas browser client with keyboard-accessible role HUD, `<5 min` onboarding cues, bridge & defense rendering, chronicle viewer, and reconnect UX.
- **License:** GNU AGPL-3.0 (`LICENSE`). All contributions must be compatible with AGPL-3.0.

## Domain Invariants

Always read and apply [`.agents/skills/manyfold-lands-validation/SKILL.md`](.agents/skills/manyfold-lands-validation/SKILL.md):

1. **Authoritative simulation separation:** Keep deterministic world state (`packages/sim`) isolated from networking (`packages/server`) and rendering (`packages/client`).
2. **Conservation & idempotency:** Resource transfers, crafting, and construction contributions must be atomic and idempotent. Retried, interrupted, or reconnected commands must never duplicate or silently destroy items.
3. **Cooperative safety:** Multi-builder placement and repair must avoid conflicting ownership or double spending. Refused placements must explain why and leave materials recoverable.
4. **Deterministic persistence & privacy:** Snapshots retain schema version, seed, and tick/event sequence so reloaded state matches identically. Exported world history omits all private player identifiers.
5. **Honest playtest & scale evidence:** Report simulated clients separately from live human players. Never extrapolate a single-region benchmark into a global-scale claim.

## Working Contract & Hygiene

- Before spending or launching any audit, run [the owner comment preflight](docs/review-bound.md) from the trusted default branch with `python3 -I scripts/review_bound.py preflight` and the exact PR, models and efforts. Stop if the consumer, supported identities or verified receipt path is missing or stale. Recheck after changes to the head, target, PR description or evidence.
- One scoped task per branch, worktree, and PR. Keep diffs small and reviewable.
- Write a failing acceptance test or check first (`red -> green`) before implementing a change.
- Run heavy commands (builds, test suites, browser automation) in GitHub Actions (`ubuntu-latest`) or on a Linux build box—never stack heavy builds on a developer laptop.
- Never commit secrets, credentials, paid API keys, or unverified claims. No spend or external purchases without explicit owner approval.
- Write code, docs, and commit messages in English.
- Keep `PROGRESS.md` current when milestones land, and record owner-only decisions or dependencies in `BLOCKERS.md`.

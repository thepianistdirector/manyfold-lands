# Manyfold Lands Roadmap — 12-Month Civilization Engine Arc

> **Current state:** No playable build exists yet. `main` holds the governance docs, this roadmap, the Tanduna quest catalog, the W1-T1 riverside session design and the TypeScript workspace scaffold (`packages/sim`, `packages/server`, `packages/client`, merged in T3, [#16](https://github.com/thepianistdirector/manyfold-lands/pull/16)). Every milestone below graduates only on reproducible tests, measured benchmarks, or observed playtest evidence—never on unverified claims.

## Why This Exists — What Changes for Players & Communities

Online multiplayer worlds today force a false choice: corporate walled gardens that vanish or go pay-to-win the moment a studio pivots, brutal survival grinds that punish anyone with a real life, or lonely single-player sandboxes where nothing you build matters to another human being.

**Manyfold Lands exists to give ordinary people back the joy of building a lasting civilization together—in a browser tab, owned forever by the community that built it.**

In 12 months, anyone should be able to click a link with zero installation, join 16–32 neighbors on a living 2D/isometric river valley, pick up a meaningful job in under 5 minutes, build real infrastructure, defend their town together against telegraphed threats, read the living chronicle of who shaped every bridge and watchtower, and host or mod their own persistent community world under GNU AGPL-3.0.

## The Bold 12-Month Vision (v1.0 Target)

By **Month 12 (end of Q4)**, Manyfold Lands aims to ship a **complete, self-hostable, generation-spanning cooperative civilization game in the browser**:

1. **Zero-install 2D/isometric browser experience:** Smooth, keyboard- and mouse-accessible HTML5 Canvas client running on everyday laptops and Chromebooks, connected to an authoritative TypeScript WebSocket server supporting **32 simultaneous players per persistent region** with sub-100ms authoritative tick latency and seamless reconnect recovery.
2. **A full four-stage settlement arc in one living world:** From **Riverside Crossing** (co-building the first bridge in 45 minutes) → **Market & Craft Town** (workshops, supply convoys, voluntary civic job boards, transparent town rules) → **Defended Frontier** (telegraphed seasonal river surges and light PvE skirmisher waves where Builders, Couriers, and Fabricators fortify and defend together) → **Generational Chronicle** (every landmark, invention, law, and defense victory preserved as an inspectable, exportable world history).
3. **Community sovereignty by default:** Any small group can spin up a persistent region in under 15 minutes using the **Region & Content Kit**, author versioned scenario/recipe packs without breaking saves, rehearse atomic cross-region trade without duplication exploits, and publish their finished season as a browsable static World Chronicle.

### What Must Be True to Hit This in 12 Months

This target is deliberately aggressive. Hitting it requires four hard engineering and design bets from Day 1:

- **Deterministic simulation first (`packages/sim`):** World authority, resource conservation, cooperative construction, defense events, and save snapshots live in pure, dependency-free TypeScript tested with seeded property tests before any visual polish.
- **Playable in a browser early (Q1):** Human playtests of the 45-minute bridge loop happen in Q1 so boring chores or role bottlenecks get redesigned immediately instead of discovered after a year of code.
- **Modular contributor lanes:** Clean separation between `packages/sim`, `packages/server`, `packages/client`, and versioned content packs lets independent open-source contributors and Tanduna quests ship vertical slices in parallel without merge chaos.
- **Evidence over hype:** Simulated 32-client load tests are always reported separately from live human sessions, and single-region benchmarks are never extrapolated into global-shard claims.

## First Users, Contributors & Scope Boundaries

- **First contributors:** Indie/open-source developers and Tanduna coding agents building deterministic simulation, authoritative WebSocket sync, accessible 2D/isometric UI, and content tooling.
- **First players:** Small groups of cooperative logistics and living-economy players (fans of Eco, Foxhole, and Veloren) joining ~45-minute browser playtests with zero install friction.
- **Explicit Year-1 scope:** Browser 2D/isometric client, authoritative TypeScript WebSocket server, 1 persistent region (16–32 players), cooperative construction & economy, voluntary civic jobs & transparent rules, playable world history, self-hostable Region & Content Kit, and **light cooperative settlement defense/combat** (PvE threats rewarding teamwork across all roles).
- **Explicitly out of scope:** Pay-to-win mechanics, NFTs or speculative land markets, claiming a single global shard of millions of simultaneous players, heavy 3D engines, PvP griefing, and multi-region federation before the core riverside bridge session is fun.

---

## Full 12-Month Quarterly Arc

Each quarter defines **what ships**, **what a player or host can do**, and **the observable proof required** to advance. Wave IDs (`W1`–`W6`) link directly to the authored contracts in [`TASKS.md`](TASKS.md) and scoped quests in [`tanduna/quests.json`](tanduna/quests.json).

### Q1 (Months 1–3) — Playable Riverside Bridge & Trustworthy Kernel (`v0.1` · Waves W1–W3)

**What ships:**
- TypeScript `pnpm` monorepo (`packages/sim`, `packages/server`, `packages/client`) with strict types and automated CI.
- W1-T1 riverside first-session specification & W1-T2 facilitated newcomer role simulation.
- **W2-T1 (`packages/sim`):** Atomic, idempotent resource transfers, bounded inventories, crafting, and versioned deterministic snapshots.
- **W2-T2 (`packages/sim`):** Multi-builder cooperative bridge placement and repair kit with conflict-free pooling and clear rejection recovery.
- **W3-T1 (`packages/server`):** Authoritative 16–32 player WebSocket server with role hot-swap, duplicate-command protection, and reconnect snapshot resync.
- **W3-T2 (`packages/client`):** Zero-install 2D/isometric HTML5 Canvas client with `<5 min` newcomer guidance, keyboard-accessible role HUD, and visible bridge completion.

**What a player can do at the end of Q1:**
Open a URL in any modern browser, pick **Builder**, **Courier**, or **Fabricator**, understand their first useful action in under 5 minutes, haul and fabricate materials with up to 31 neighbors, co-build a 6-segment riverside bridge in ~45 minutes, survive a mid-session disconnect cleanly, and watch the crossing open permanently.

**Observable outcomes (v0.1 release gate):**
- Automated conservation and property tests prove zero item duplication or silent loss across retries, interruptions, and snapshot reloads (`ML-Q03`, `ML-Q04`).
- Automated 32-client reconnect soak test converges every client to the exact authoritative world hash (`ML-Q06`).
- Observed newcomer sessions confirm `<5 min` role comprehension, zero soft-locks when a role drops, and voluntary desire to play again.

### Q2 (Months 4–6) — Living Town Economy, Civic Jobs & Cooperative Defense (`v0.2` · Wave W4)

**What ships:**
- Expanded town infrastructure (sawmill, masonry yard, granary, depots, watchtowers, and defensive barricades).
- **W4-T1:** Voluntary public job board and bounded settlement proposals/permissions that cannot silently seize player labor.
- **W4-T2:** Inspectable **World History Chronicle** tracing landmarks, inventions, town decisions, and public contributor handles across save migrations.
- **W4-T3 (proposed; contract pending in `TASKS.md`):** **Light cooperative settlement defense**—telegraphed seasonal river surges and frontier skirmisher waves targeting bridge piers and depots, where Fabricators craft barricades/tools, Couriers run urgent supply lines, and Builders reinforce and repair together.

**What a player can do at the end of Q2:**
Log in days after the bridge opened to a town that genuinely evolved while they were offline; inspect any landmark to see who built and defended it; post or fulfill voluntary civic jobs; vote on clear, contestable town rules; and rally with neighbors to repel a telegraphed threat without combat ever becoming a PvP grief-fest.

**Observable outcomes (v0.2 release gate):**
- Adversarial permission and griefing tests prove newcomers understand who can change a rule and hostile actors cannot steal pooled work.
- Telegraphed defense events are deterministically tested for cooperative win paths and recoverable pier damage without soft-locking (`ML-Q05`, `ML-Q10`).
- World History survives schema migration and exports zero private identifiers (`ML-Q09`).

### Q3 (Months 7–9) — Community-Owned Worlds, Region Mod Kit & Safe Trade Rehearsal (`v0.3` · Wave W5)

**What ships:**
- **W5-T1:** One-command self-hostable **Region & Content Kit** (container/Node server bundle, reference Riverside Crossing region, versioned content-pack schema & loader, automated backup/restore CLI).
- **W5-T2:** Sandboxed cross-region caravan/trade handoff prototype with atomic escrow, replay/duplication guards, and host moderation tooling.

**What a player & community host can do at the end of Q3:**
Any small community deploys its own persistent AGPL-3.0 region in under 15 minutes using published docs alone, swaps in a custom regional content pack (e.g., alpine pass, flood delta, timber frontier) without corrupting saves, and tests inter-region trade safely before opening cross-server borders.

**Observable outcomes (v0.3 release gate):**
- An independent second operator installs, backs up, and restores the reference region using only published instructions.
- Incompatible or malformed content packs fail with explicit diagnostics while leaving saved worlds intact (`ML-Q11`).
- Interrupted cross-region transfer stress tests settle exactly once or recover ownership visibly.

### Q4 (Months 10–12) — Open Community Seasons, Accessibility & Proven Scale (`v1.0` · Wave W6)

**What ships:**
- **W6-T1:** Repeatable single-region load and hosting-cost benchmark suite publishing real concurrency, tick latency, bandwidth, backup-restore drills, and graceful overload refusal on documented commodity hardware.
- **W6-T2:** Full keyboard-only and high-contrast accessibility pass, standalone **World Chronicle Archive Exporter** (turn any finished town into a shareable static historical chronicle), and the first **open multi-week Community Season** across independent community-hosted regions.

**What a player & community can do at the end of Q4:**
Play a full multi-week generational season from muddy riverbank to thriving, defended town—accessible by keyboard and readable HUD—then publish the town's permanent illustrated chronicle and hand the world archive to the next community season.

**Observable outcomes (v1.0 release gate):**
- Public benchmark report publishes real hardware, concurrency, p50/p95 tick latency, bandwidth, and hosting cost per active player (`ML-Q12`).
- Players with varied accessibility needs validate keyboard-only play, readable UI, and onboarding (`ML-Q07`, `ML-Q08`).
- Public season retrospective publishes real retention, moderation burden, and enjoyment findings honestly.

---

## How Small Quests Ladder Up

Every contributor quest in [`tanduna/quests.json`](tanduna/quests.json) (and its mirrored GitHub [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest) issues) is intentionally small enough for one focused PR while directly unlocking a quarterly milestone:

| Quarter | Milestone | Quests |
|---|---|---|
| **Q1** | W1–W3 (Playable Riverside Bridge `v0.1`) | `ML-Q01`, `ML-Q02`, `ML-Q03`, `ML-Q04`, `ML-Q05`, `ML-Q06`, `ML-Q07`, `ML-Q08` |
| **Q2** | W4 (World History & Cooperative Defense `v0.2`) | `ML-Q09`, `ML-Q10` |
| **Q3** | W5 (Region & Content Kit `v0.3`) | `ML-Q11` |
| **Q4** | W6 (Chronicle Export & Proven Scale `v1.0`) | `ML-Q12` |

See [`TASKS.md`](TASKS.md) for detailed wave contracts and [`PROGRESS.md`](PROGRESS.md) for verified status.

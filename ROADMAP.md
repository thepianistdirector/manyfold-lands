# Manyfold Lands Roadmap

## 12-Month North Star

Build a **zero-install 2D/isometric browser game** (TypeScript + authoritative WebSocket server) where 16–32 players share a persistent riverside settlement, specialize in interdependent civilian roles, construct lasting landmarks, defend the settlement together against light cooperative threats, preserve playable world history, and self-host community regions under AGPL-3.0.

## First Users & Contributors

- **Contributors:** Indie/open-source developers and Tanduna coding agents building clean, testable cooperative simulation, networking, and 2D web client systems.
- **First players:** Small groups of fans of cooperative logistics and living-economy games (such as Eco and Foxhole) who can join a ~45-minute session in a browser with zero installation.

## What v0.1 Must Prove

One playable ~45-minute cooperative riverside bridge session proving that:
1. A newcomer understands a useful action for their role (`builder`, `courier`, or `fabricator`) in **under 5 minutes**.
2. Resource transfers, crafting, and cooperative construction cannot duplicate or lose materials under retries, interruptions, or concurrent actors.
3. A disconnected player or a missing role does not stall the settlement, and reconnecting restores exact authoritative state.
4. Completing the crossing produces a visible, persistent landmark recorded in world history.

## Explicit Scope Boundaries (Year 1)

- **In scope (Year 1):** Browser 2D/isometric client, authoritative TypeScript WebSocket server, 1 persistent community region (16–32 players), cooperative economy/construction, inspectable world history, self-hostable region kit, and **light cooperative settlement defense/combat** (PvE threats that reward teamwork across roles).
- **Out of scope:** Pay-to-win mechanics, NFTs or speculative land markets, a single global shard claiming millions of simultaneous players, heavy 3D engines, and multi-region federation before a single settlement session is genuinely fun.

---

## Milestones

The sequence reflects technical and playtest dependencies rather than calendar promises. Each milestone advances when its observable outcomes are verified with reproducible evidence.

### W1 — One bridge worth building
**Outcome:** Prove on paper and in design that cooperation across three roles creates a satisfying, non-grindy first session.
- **W1-T1: Design the riverside first session.** Specify arrival, the 5/15/45-minute arc, three roles (`builder`, `courier`, `fabricator`), failure/missing-role recovery, and the visible crossing payoff.
- **W1-T2: Test roles and shared ownership.** Run a facilitated simulation with newcomers, log friction/boredom points, and refine role handoffs so disconnects never stall the bridge.

### W2 — A trustworthy village kernel (`packages/sim`)
**Outcome:** Deterministic, tested TypeScript simulation kernel where resources, construction, and persistence obey strict conservation invariants.
- **W2-T1: Build the resource transaction slice.** Bounded inventories, atomic idempotent transport and crafting, and deterministic save/reload snapshots verified by automated tests.
- **W2-T2: Build cooperative placement and repair.** Multi-builder bridge kit with conflict-free material pooling, clear rejection reasons with material recovery, and crossing-open world events.

### W3 — The first inhabited settlement (`packages/server` + `packages/client`)
**Outcome:** A playable zero-install browser session for 16–32 players over an authoritative WebSocket server.
- **W3-T1: Synchronize a settlement with reconnect recovery.** Authoritative WebSocket server with idempotent commands, role hot-swap, reconnect snapshot resync, and documented concurrency/latency measurements.
- **W3-T2: Playtest the bridge session.** Zero-install 2D/isometric browser client integrating roles, construction, transport, `<5 min` onboarding cues, and crossing completion—validated in observed newcomer sessions.

### W4 — A society with a memory & cooperative defense
**Outcome:** Settlements remember what players built, coordinate voluntary public jobs, and weather light cooperative threats together.
- **W4-T1: Prototype settlement rules and public jobs.** Bounded proposals, transparent permissions, and voluntary jobs that cannot silently seize player work.
- **W4-T2: Make world history playable.** Record major landmarks, inventions, defenses, and community decisions as inspectable history surviving save migrations.
- **W4-T3: Light cooperative settlement defense (proposed; contract pending in `TASKS.md`).** Add telegraphed PvE threats (e.g., river surges or skirmishers targeting bridge piers) that builders, couriers, and fabricators counter together without soft-locking the session.

### W5 — Communities can own their worlds
**Outcome:** Any community operator can host a persistent region cleanly and extend content safely.
- **W5-T1: Publish a region and content kit.** Package the server, reference riverside region, and versioned content boundary so a second operator can deploy from published docs alone.
- **W5-T2: Rehearse trade and abuse across regions.** Prototype explicit region handoffs and adversarial controls against duplication and griefing before enabling inter-region trade.

### W6 — Earn the right to grow
**Outcome:** Expand only on measured operating cost, accessibility, and real player retention.
- **W6-T1: Measure capacity and hosting cost.** Repeatable load scenarios publishing actual hardware, concurrency, latency, backup restore, and overload refusal behavior.
- **W6-T2: Run an accessible community season.** Pilot a limited browser season testing keyboard navigation, readable UI, onboarding, moderation load, and voluntary return rate.

See [`TASKS.md`](TASKS.md) for detailed authored contracts and [`PROGRESS.md`](PROGRESS.md) for verified status.

# Manyfold Lands · A year on the river

Who gets the next cart? That question should still matter after the bridge opens. A crew that uses its last spare timber now leaves the next generation a different repair job. This is the design target. [Progress](PROGRESS.md) tracks what has landed.

## Six demos for the first crossing

The first quarter contains all six waves and [37 quests](docs/plan/quarter-1.md). Dates are targets. A wave needs its demonstration and the linked acceptance evidence before it counts.

- **Wave 1 · Dec 8–21** — Pack a load, refuse an extra item, craft, save and reopen with identical counts. Teach the route with three role cards.
- **Wave 2 · Dec 22–Jan 4** — Let two Builders race for the last rope. Undo an unfinished contribution, cover a missing role and open the crossing once.
- **Wave 3 · Jan 5–18** — Drop a loaded Courier. Rejoin before grace, repeat after expiry and restart from the last good save.
- **Wave 4 · Jan 19–Feb 1** — Use two tabs. Deliver planks, see the same pier fill and reconnect to a matching view.
- **Wave 5 · Feb 2–15** — Send a friend a link. Find a job, ask for rope and complete a handoff with keyboard, touch and sound off.
- **Wave 6 · Feb 16–Mar 1** — Restore a hosted rehearsal, compare simulated clients and observe two consenting newcomer groups separately.

Use the [handoff exercises](docs/plan/inheritance.md) to explore what follows the crossing. They are separate from the six published waves. The experiments do not satisfy a release gate.

## Quarterly targets

By November 2027, aim to turn a first delivery into a multi-week town season. A new group should inherit the crossing, understand a repair decision and export its own history.

### Q1 · Dec 2026–Feb 2027 · v0.1 · Open the crossing with friends

By March 1, aim for a 45-minute crossing in a browser. Two friends can cover three roles. The first load changes which pier they can finish, and a lost connection leaves it recoverable.

- Reconcile every transfer, recipe and contribution after retries, drops and reloads.
- Several players build the six bridge segments together, and every refused action explains why.
- One server holds the world for up to 32 players; a dropped player rejoins with nothing lost.
- Players haul, craft and build in a browser tab with mouse or keyboard alone.
- A newcomer finds a useful action in under five minutes, guided by one clear hint.
- A 32-player simulated soak, a hosting guide and a playtest kit are ready for the first real sessions.
- The first facilitated sessions with real newcomers run at the end of the quarter, reported separately from simulated tests.
- Record first useful actions under five minutes, avoid unrecoverable stalls and ask about replay in at least two facilitated sessions of three or more newcomers. Compare all 32 simulated clients with the server after drops in a separate run.
- Rehearse a mistaken adviser suggestion separately. Reject it, preview a correction, undo it and keep the manual delivery intact.

### Q2 · Mar–May 2027 · v0.2 · Inherit a town worth repairing

Return days later to decide whether the sawmill supplies a granary, market or watchtower first. Let a new crew vote on reserves, follow a flood warning and repair the bridge without losing the original builders’ names.

- The world persists for days and the town grows with new workshops, storage and watchtowers.
- A voluntary town job board where nobody's work can be taken without consent.
- Simple town rules that players can read, propose and vote on.
- Cooperative defense against announced floods and raids, with damage that can always be repaired.
- Run follow-up sessions with real groups after each big change and publish an honest report on each.
- Compare two visits across a save upgrade. Verify consent for jobs, a readable vote, deterministic repair after a warning and a public history free of private identifiers.
- Compare two saves after the same flood. Test whether a fresh crew can explain the extra trip before reading the chronicle. Match public results in a module, CLI, HTTP API and MCP.

### Q3 · Jun–Aug 2027 · v0.3 · Take your valley to a new host

Give an independent host the Region & Content Kit. Time a clean one-command setup, restore yesterday’s save and swap in a map. Interrupt a test caravan before opening trade to other regions.

- One-command Region & Content Kit with backups and restore, tested by an independent second host.
- Versioned content packs for maps and recipes; a broken pack is refused with a clear message and saves stay intact.
- A safe trade rehearsal between two worlds where every transfer settles exactly once or is visibly returned.
- Moderation tools that let hosts keep their worlds friendly.
- Have a second host reach a working region in under 15 minutes. Reject a bad pack without changing a save and reconcile both ends after a retried caravan.
- Switch advisers midway through a public fork. Disconnect, keep playing, refuse a stale proposal and resume the same order on another host.

### Q4 · Sep–Nov 2027 · v1.0 · Leave a history the next group can use

Invite communities to run multi-week seasons. A newcomer following the keyboard route should be able to trace a timber delivery through a flood repair to an illustrated World Chronicle.

- The first open multi-week community season across several community-hosted worlds.
- Keyboard-only play and readable colours checked with players who rely on them.
- A chronicle exporter that turns a finished town into a shareable web page with no private data.
- A public benchmark of players per server, latency, bandwidth and hosting cost on stated hardware.
- An honest season retrospective covering retention, moderation load and enjoyment.
- Check a complete keyboard route with players who rely on it. Audit an offline export for private data and report p50 and p95 tick times, bandwidth, hardware, duration, restore time and cost per active player.
- Target 16–32 concurrent players per region. Have an independent contributor author a playable chapter. Let a new group replay either choice offline and verify that the shared save never changes.

## Beyond the first year

By late 2029, aim for hundreds of community worlds. Test a 100-player region on a low-cost host before advertising capacity. Have two elected councils reopen a trade route after an interruption and reconcile both inventories. Trace how two towns with different trades and laws handle the same shortage. Share season rules, maps and classroom scenarios in an open library.

By late 2031, aim for thousands of independently run worlds. A player and contributor foundation would steward an open library and an opt-in archive. Test portability by moving a class project to another host without personal data. Require a successor council to continue a season after its founding host leaves.

By late 2036, aim for thousands of strangers to inherit the same civilisation across successive seasons. Let a new group play both sides of a centuries-old decision, trace who bore its cost and leave a different institution for the next generation.

- Follow a single consignment through workshops, a trade law, a flood and a change of government across independently hosted regions.
- Have contributors exchange playable chapters, maps, professions and institutions with versioned rules and explicit permissions.
- Move a chapter to an independent host after its founders leave. Reproduce both histories offline with matching public balances and no private state.

## When to hold a release

If a load disappears, stop and replay its command history before adding a new recipe. If a group stalls, record the missing cue and test it again before adding another job. A test run can establish counts and timing. Only players can tell us why they came back.

Keep the game in a zero-install 2D browser tab with a TypeScript simulation and one authoritative WebSocket server per community. Light cooperative defence belongs in Q2, including bridge repair from ML-Q25. No pay-to-win, NFTs, speculative land, global shard, heavy 3D or PvP griefing. See the [roadmap data](tanduna/roadmap.json) and [owner mandate](AGENTS.md).

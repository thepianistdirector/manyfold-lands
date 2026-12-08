# Manyfold Lands

**Build a civilization from the ground up, one shared job, invention and generation at a time.** Manyfold Lands is an open-source (AGPL-3.0) project building a **zero-install 2D/isometric browser game** (TypeScript + authoritative WebSocket server) aiming to let 16–32 neighbors share a persistent riverside settlement, take interdependent civilian roles, construct lasting landmarks, defend their town together against light cooperative threats, preserve playable world history, and own their worlds forever through a self-hostable community kit.

![Manyfold Lands: aspirational concept, not an implemented product](assets/vision-concept.png)

> **Current status:** No playable build or workspace code exists yet; this README describes our 12-month vision and v0.1 target. Governance, the full Q1–Q4 roadmap, validation invariants, and 12 scoped contributor quests (`tanduna/quests.json`) are live; the TypeScript workspace (`packages/sim`, `packages/server`, `packages/client`) lands next in T3. The image above is an AI-generated vision reference, not a screenshot (see [`assets/README.md`](assets/README.md)). See [`PROGRESS.md`](PROGRESS.md) for exact verified status.

## Why We Are Building This

Most multiplayer worlds either trap your effort inside a corporate server that shuts down or turns pay-to-win, or turn cooperation into an exhausting second job. Manyfold Lands aims to change that: click a browser link with zero install, do something genuinely useful for your town in under 5 minutes, see your bridge, workshop, or defense barricade permanently reshape the world, and let any community host, mod, and archive its own living civilization under AGPL-3.0.

## The 12-Month Arc (Q1 → Q4)

- **Q1 (`v0.1` · Playable Riverside Bridge):** Deterministic TypeScript simulation kernel, authoritative 16–32 player WebSocket server with clean reconnect recovery, and zero-install 2D/isometric browser client proving a ~45-minute cooperative bridge session with 3 roles (**Builder**, **Courier**, **Fabricator**) and `<5 min` newcomer comprehension.
- **Q2 (`v0.2` · Living Town & Cooperative Defense):** Workshops, voluntary civic job boards, transparent anti-seizure settlement rules, inspectable **World History Chronicle**, and Year-1 **light cooperative settlement defense** (telegraphed river surges and frontier skirmishers countered by all roles together).
- **Q3 (`v0.3` · Community-Owned Worlds):** One-command self-hostable **Region & Content Kit** with versioned scenario/mod packs and atomic cross-region trade rehearsal.
- **Q4 (`v1.0` · Open Community Seasons & Proven Scale):** Exportable static World Chronicles, full keyboard/high-contrast accessibility, published single-region concurrency & hosting-cost benchmarks, and the first open multi-week community season.

Read the full quarterly plan and observable gates in [`ROADMAP.md`](ROADMAP.md).

## How to Run

The TypeScript workspace (`pnpm` monorepo for `packages/sim`, `packages/server`, and `packages/client`) has not been scaffolded yet (tracked as T3 in [Issue #1](https://github.com/thepianistdirector/manyfold-lands/issues/1)).

Today you can verify repository contracts and the Tanduna quest catalog locally:

```sh
git status --short
node scripts/validate-quests.mjs --self-test
node scripts/validate-quests.mjs tanduna/quests.json
```

Once T3 lands, this section will document `pnpm install`, `pnpm typecheck`, `pnpm test`, and local `pnpm dev` commands for the server and browser client.

## How to Contribute

Every small PR directly advances the Q1–Q4 roadmap. Contribute via **Tanduna** or a **GitHub Pull Request**:

1. **Via Tanduna:** Browse the 12 scoped quests in [`tanduna/quests.json`](tanduna/quests.json) and the matching GitHub issues labeled [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest) and [`good first issue`](https://github.com/thepianistdirector/manyfold-lands/labels/good%20first%20issue) (direct publication to [tanduna.com](https://tanduna.com) is tracked in [`BLOCKERS.md`](BLOCKERS.md)).
2. **Via GitHub PR:** Pick an open `quest` issue or review [`TASKS.md`](TASKS.md), confirm scope with a maintainer, read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and the [validation skill](.agents/skills/manyfold-lands-validation/SKILL.md), write a failing test first where applicable, and submit a focused PR with reproducible evidence.

We welcome simulation engineers, TypeScript/Canvas developers, game designers, accessibility testers, community server hosts, and coding agents working under maintainer review.

## Scope & What We Are Not Promising

- **No** pay-to-win mechanics, speculative land market, or NFT economy.
- **No** claim of a single global shard simulating millions of simultaneous players—scale grows through self-hosted community regions.
- **No** heavy 3D engine, PvP griefing, or multi-region federation before the core riverside bridge session is fun.
- **Yes** to **light cooperative settlement defense/combat** during Year 1 (telegraphed PvE threats that reward teamwork across civilian roles).
- **No** paid offers, crowdfunding, or unverified claims; every quarter graduates on real tests, measured benchmarks, and human playtest evidence.

## Related References

- [Eco](https://wiki.play.eco/en/Laws)
- [Foxhole](https://www.foxholegame.com/about-foxhole)
- [Veloren](https://book.veloren.net/introduction/what-is-veloren.html)

These are design references, not partners or endorsements.

## License

Published under [GNU AGPL-3.0](LICENSE). See [`ROADMAP.md`](ROADMAP.md), [`CONTRIBUTING.md`](CONTRIBUTING.md), [`PROGRESS.md`](PROGRESS.md), and [`BLOCKERS.md`](BLOCKERS.md).

# Manyfold Lands

**Build a civilization from the ground up, one shared job, invention and generation at a time.** Manyfold Lands is an open-source (AGPL-3.0), zero-install 2D/isometric browser game built with TypeScript and an authoritative WebSocket server, where 16–32 players share a persistent riverside settlement, take interdependent civilian roles, construct lasting landmarks, defend the town together, and leave a playable history for the next generation.

![Manyfold Lands: aspirational concept, not an implemented product](assets/vision-concept.png)

> **Current status:** Pre-v0.1 foundation & active buildout. The architectural direction, roadmap, and validation invariants are established; the playable TypeScript monorepo (`packages/sim`, `packages/server`, `packages/client`) is actively being built milestone by milestone. The image above is an AI-generated vision reference, not a screenshot (see [`assets/README.md`](assets/README.md)). See [`PROGRESS.md`](PROGRESS.md) for exact verified status.

## What v0.1 Will Prove

Arrive at a riverside settlement where food and materials cannot cross the water reliably. Pick a role—**Builder**, **Courier**, or **Fabricator**—and work with up to 32 players in a ~45-minute browser session to construct and open a shared bridge:

- Newcomers spot a useful action in **under 5 minutes** without grinding prerequisites.
- Resource transfers, crafting, and cooperative construction are **atomic and duplication-free** even across retries or disconnects.
- A missing role or disconnected player never stalls the session, and reconnecting restores authoritative world state cleanly.
- Returning players see the landmark and world history their group created.

## How to Run

The TypeScript workspace (`pnpm` monorepo for `packages/sim`, `packages/server`, and `packages/client`) is being scaffolded in the next milestone (tracked in [Issue #1](https://github.com/thepianistdirector/manyfold-lands/issues/1)).

Today you can verify repository contracts and metadata locally:

```sh
git status --short
python3 -c 'import json; [json.load(open(f)) for f in ("project-plan.json", "task-contracts.json", ".github/review-models.json")]'
```

Once the workspace PR lands, this section will list exact `pnpm install`, `pnpm test`, and `pnpm dev` commands to launch a local settlement server and browser client.

## How to Contribute

You can contribute via **Tanduna** or directly through a **GitHub Pull Request**:

1. **Via Tanduna:** Browse scoped quests on [Manyfold Lands on Tanduna](https://tanduna.com/projects/manyfold-lands) (and mirror issues labeled [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest) or [`good first issue`](https://github.com/thepianistdirector/manyfold-lands/labels/good%20first%20issue)).
2. **Via GitHub PR:** Pick an open `quest` issue, read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and the [validation skill](.agents/skills/manyfold-lands-validation/SKILL.md), write a failing test first, and open a focused PR with reproducible evidence.

We welcome simulation engineers, TypeScript/Canvas developers, game designers, accessibility testers, and coding agents working under maintainer review. Accepted, reproducible work matters more than raw code volume.

## Scope & What We Are Not Promising

- **No** pay-to-win mechanics, speculative land market, or NFT economy.
- **No** claim of a single global shard simulating millions of simultaneous players—scale grows through self-hosted community regions.
- **No** heavy 3D engine or multi-region federation before the core riverside bridge session is fun.
- **Yes** to **light cooperative settlement defense/combat** during Year 1 (PvE threats that reward teamwork across civilian roles).
- **No** paid offers, crowdfunding, or calendar delivery promises; each milestone advances on real playtest and technical evidence.

## Related References

- [Eco](https://wiki.play.eco/en/Laws)
- [Foxhole](https://www.foxholegame.com/about-foxhole)
- [Veloren](https://book.veloren.net/introduction/what-is-veloren.html)

These are design references, not partners or endorsements.

## License

Published under [GNU AGPL-3.0](LICENSE). See [`ROADMAP.md`](ROADMAP.md), [`CONTRIBUTING.md`](CONTRIBUTING.md), [`PROGRESS.md`](PROGRESS.md), and [`BLOCKERS.md`](BLOCKERS.md).

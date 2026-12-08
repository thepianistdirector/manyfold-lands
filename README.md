# Manyfold Lands

![A painted riverside valley where small workers build a wooden bridge together (illustration, not a screenshot)](docs/assets/tanduna/cover.jpg)

**Manyfold Lands is a free game, built in the open, that people will play in a browser tab to build a lasting town together.** Nobody wins by beating anyone else. The group wins when the bridge it worked on opens, and the town remembers who built it. The aim is nothing to install, nothing to buy, and a world any community can run itself. None of this is playable yet (see below).

**Who it is for.** Groups of friends, clubs, classes and online communities that want a calm, cooperative game where everyone has a useful job from the first minutes. It is also for developers and designers who want to help build a fair, open multiplayer world that its players own.

**What works today.** The first 45-minute session is designed and checked on paper, turn by turn: three roles (Builder, Courier, Fabricator) work together to build a six-part bridge across a river ([design](docs/design/riverside-first-session.md)). The code project (a TypeScript workspace with `packages/sim`, `packages/server` and `packages/client`) is set up with automated checks that run on every pull request and every push to `main`.

**What does not exist yet.** There is no playable game yet: no game server and no game screen. The next three months build both, step by step. The images on this page are illustrations of where the project is going, not screenshots ([how they were made](docs/assets/tanduna/IMAGES.md)). See [`PROGRESS.md`](PROGRESS.md) for the exact verified status.

**How you can help.** Pick a quest on the project's [Tanduna page](https://tanduna.com/projects/manyfold-lands/roadmap) or from the [quarter plan](docs/plan/quarter-1.md). Each one is small, says exactly what to change and how it is checked, and can be finished in one sitting by a person or a coding agent. Design, writing and testing quests are as welcome as code.

## Roadmap

The full roadmap, with what each quarter must prove, is in [`ROADMAP.md`](ROADMAP.md).

**Next 3 months: the first playable bridge.** By March 1, 2027 a group of people should be able to open a link, pick a role, and build the bridge together in their browsers. The work runs in six two-week waves, 52 quests in all, listed in [`docs/plan/quarter-1.md`](docs/plan/quarter-1.md) and on the [Tanduna roadmap](https://tanduna.com/projects/manyfold-lands/roadmap):

- **Dec 8–21:** *Materials never vanish.*
- **Dec 22–Jan 4:** *The bridge can be built together.*
- **Jan 5–18:** *One shared world on a server.*
- **Jan 19–Feb 1:** *The river in a browser tab.*
- **Feb 2–15:** *Anyone can join in five minutes.*
- **Feb 16–Mar 1:** *Ready for the first real sessions.*

**12 months: from one bridge to a living town.**

- **By March 2027:** you can open a link with friends, each pick a role, and build a bridge across the river together in about 45 minutes. A dropped connection does not cost anyone their work.
- **By the end of May 2027:** you can come back days later to a town that kept growing, take on voluntary town jobs, vote on simple town rules, and defend the town together against a clearly announced flood or raid.
- **By the end of August 2027:** any small community can run its own permanent world on a cheap server in under 15 minutes, swap in its own map and recipes without breaking saves, and test trading with a neighbouring world safely.
- **By the end of November 2027:** you can play a multi-week season from a muddy riverbank to a defended town, with full keyboard play and readable colors, and publish your town's illustrated history as a web page.

**3 years: a network of worlds owned by their players.** Hundreds of player-hosted worlds, each for up to 100 people and costing about the price of a coffee per month to run, joined by trade roads so that every trade settles exactly once. Towns elect councils and keep public works going across generations of players, and schools use ready-made scenarios to teach cooperation and local government.

**5 years: the open commons for building worlds together.** The open, community-governed engine and library people reach for when they want to build a shared world, in a game, a classroom or a civic workshop. A foundation of players and contributors steers it, and no company can switch it off, sell its players' work or turn it into pay-to-win.

![The same valley a year later, with the bridge finished and a market town on the bank (illustration)](docs/assets/tanduna/town-future.jpg)

## How to Run

Requires Node.js >= 22 and `pnpm`:

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
node scripts/validate-quests.mjs --self-test
node scripts/validate-quests.mjs tanduna/quests.json
```

Playable local server and browser client commands (`pnpm dev`) will be added when the server and client waves land (tracked in [Issue #1](https://github.com/thepianistdirector/manyfold-lands/issues/1)).

## How to Contribute

1. **Via Tanduna:** pick a published quest on the project's page at [tanduna.com](https://tanduna.com). The quarter's quests are also listed in [`docs/plan/quarter-1.md`](docs/plan/quarter-1.md), and the earlier catalog with its GitHub issues is in [`tanduna/quests.json`](tanduna/quests.json) (label [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest)).
2. **Via GitHub PR:** read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md) and the [validation skill](.agents/skills/manyfold-lands-validation/SKILL.md), start after the quests yours depends on have merged, write a failing test first where it applies, and open one focused PR that names the quest.

We welcome simulation engineers, TypeScript and Canvas developers, game designers, accessibility testers, community server hosts, and coding agents working under maintainer review.

## Scope & What We Are Not Promising

- **No** pay-to-win mechanics, speculative land market, or NFT economy.
- **No** claim of a single global server holding millions of players; scale grows through self-hosted community worlds.
- **No** heavy 3D engine, PvP griefing, or linking worlds together before the core riverside bridge session is fun.
- **Yes** to **light cooperative settlement defense** during Year 1 (clearly announced threats that reward teamwork across roles).
- **No** paid offers, crowdfunding, or unverified claims; every quarter graduates on real tests, measured benchmarks, and sessions with real people, and simulated players are always reported separately.

## Related References

- [Eco](https://wiki.play.eco/en/Laws)
- [Foxhole](https://www.foxholegame.com/about-foxhole)
- [Veloren](https://book.veloren.net/introduction/what-is-veloren.html)

These are design references, not partners or endorsements.

## License

Published under [GNU AGPL-3.0](LICENSE). See [`ROADMAP.md`](ROADMAP.md), [`CONTRIBUTING.md`](CONTRIBUTING.md), [`PROGRESS.md`](PROGRESS.md), and [`BLOCKERS.md`](BLOCKERS.md).

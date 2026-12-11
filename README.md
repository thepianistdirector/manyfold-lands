# Manyfold Lands

**Your friends have enough stone for the next pier. Who will bring the rope?** In Manyfold Lands, a Builder, a Courier and a Fabricator share one riverside settlement. The plan is a free, cooperative browser game where the next group inherits what you built and what you left in storage.

**Today on main** · Try the [paper session](docs/work/W1-T1/acceptance.md) or [run the checks](#how-to-run). There is no playable browser client, running game server or release here yet. The TypeScript workspace checks settlement defaults, a capacity rule and role prompts.

**Start contributing** · Try to overfill a six-item load in [ML-Q65](https://tanduna.com/projects/manyfold-lands/quests/tsk_70a6623316e74bec6f70db1496db0ad2), or explain a missing role in [ML-Q69](https://tanduna.com/projects/manyfold-lands/quests/tsk_a42bffe8f67bcd0067173975536fb85e). Check the claim and [contribution rules](CONTRIBUTING.md) first.

![Concept painting of workers carrying timber to a half-built bridge over a river](docs/assets/tanduna/cover.jpg)

*[Concept art](docs/assets/tanduna/IMAGES.md) for Riverside Crossing. All four illustrations predate the game screen.*

## Try the first ten minutes on paper

Use coins for materials. Play four rounds of 2½ minutes, one action each per round. Try this opening with two friends or take turns covering jobs at camp.

| Job | First move | What changes for someone else |
| --- | --- | --- |
| Builder | Spend 2 stone, 2 planks and 1 rope at the Bridgehead. | Span one opens. The bank has 2 stone, 2 planks and 1 rope left. |
| Fabricator | Weave 1 of the Workshop’s 4 timber into 2 rope. | The Courier can now collect rope with the 2 starter planks. |
| Courier | Take 2 planks and 1 rope from the Workshop to the Bridgehead. | The Builder has exactly 2 stone, 4 planks and 2 rope for span two. |

Try again. Mill twice before anyone weaves. All four Workshop timber are gone, so even a cart full of planks leaves the Builder one rope short. Send the Courier to West Yard for fresh timber. Who gets the next load? Mark the choice and leave the counts for tomorrow’s crew.

The [design](docs/design/riverside-first-session.md) fixes the recipes and costs. This alternate opening is a paper exercise. The [recorded turns](docs/work/W1-T1/acceptance.md) follow a different route and include a disconnect.

## How to run

Use Node.js 22 or newer and pnpm 12.15.0. From a shell with Git installed, run the following once.

```sh
git clone https://github.com/thepianistdirector/manyfold-lands.git
cd manyfold-lands
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
node scripts/check-quarter.mjs
```

Expect the simulation, server and client packages to pass, then a report covering six waves and 37 linked briefs. These commands exit after checking the workspace. There is no `pnpm dev` command yet.

## Where the crossing leads

In Q1, [37 quests](docs/plan/quarter-1.md) lead to a six-span crossing in about 45 minutes. Then come a town that survives a flood, a kit for community hosts and a season history anyone can read. These are [targets](ROADMAP.md). Check [merged progress](PROGRESS.md) and the [Tanduna board](https://tanduna.com/projects/manyfold-lands#roadmap-waves) separately.

We design for a 2D browser tab and a community-run region of 16–32 players. No pay-to-win, NFTs, speculative land sales, global shard, heavy 3D or PvP griefing. Light cooperative defence is planned for year one. Contributions are [AGPL-3.0](LICENSE).

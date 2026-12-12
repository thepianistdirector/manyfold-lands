# Manyfold Lands

**Four timber. A bridge or a port. Who takes the long way home?** In Manyfold Lands, friends share a riverside town. Spend the timber on a port and the next crew must cross a ford twice. They can keep an earlier promise or reopen the bridge for their children.

**Try the [local browser draft](#play-the-draft)** · [PR #34](https://github.com/thepianistdirector/manyfold-lands/pull/34) includes the [first cart](https://github.com/thepianistdirector/manyfold-lands/pull/26), two councils and a private, playable history. Open several tabs on one computer or switch jobs yourself. A local host saves the shared cart. Anyone at the table can act. The draft has no accounts, personal reconnects or public game service.

**Today on main** · Try the [paper session](docs/work/W1-T1/acceptance.md) or [run the checks](#how-to-run). There is no playable browser client, running game server or release here yet. The TypeScript workspace checks settlement defaults, a capacity rule and role prompts.

**Start contributing** · Try to overfill a six-item load in [ML-Q65](https://tanduna.com/projects/manyfold-lands/quests/tsk_70a6623316e74bec6f70db1496db0ad2), or explain a missing role in [ML-Q69](https://tanduna.com/projects/manyfold-lands/quests/tsk_a42bffe8f67bcd0067173975536fb85e). Check the claim and [contribution rules](CONTRIBUTING.md) first.

![First cart running in Chromium with two spans built, an empty cart and one rope left in the Workshop](docs/assets/first-cart.png)

*Runtime screenshot from the draft after six moves by three simulated browser tabs. See the [original concept art](docs/assets/tanduna/IMAGES.md) for the longer-term visual direction.*

## Try the first ten minutes on paper

Use coins for materials. Play four rounds of 2½ minutes, one action each per round. Try this opening with two friends or take turns covering jobs at camp.

| Job | First move | What changes for someone else |
| --- | --- | --- |
| Builder | Spend 2 stone, 2 planks and 1 rope at the Bridgehead. | Span one opens. The bank has 2 stone, 2 planks and 1 rope left. |
| Fabricator | Weave 1 of the Workshop’s 4 timber into 2 rope. | The Courier can now collect rope with the 2 starter planks. |
| Courier | Take 2 planks and 1 rope from the Workshop to the Bridgehead. | The Builder has exactly 2 stone, 4 planks and 2 rope for span two. |

Try again. Mill twice before anyone weaves. All four Workshop timber are gone, so even a cart full of planks leaves the Builder one rope short. Send the Courier to West Yard for fresh timber. Who gets the next load? Mark the choice and leave the counts for tomorrow’s crew.

The [design](docs/design/riverside-first-session.md) fixes the recipes and costs. Try the same opening in the cart rehearsal. The [recorded turns](docs/work/W1-T1/acceptance.md) follow a different route and include a disconnect.

## Play the draft

In a fresh folder with Git, Node.js 22 or newer and pnpm 12.15.0, run the following. This checks out a specific experimental commit. The [tested revision and walkthrough](https://github.com/thepianistdirector/manyfold-lands/blob/1b13c0fa9cb8c10c20f45236eaa286a4535a7aa2/packages/rehearsal/README.md) include a separate browser check.

```sh
git init first-cart
cd first-cart
git remote add origin https://github.com/thepianistdirector/manyfold-lands.git
git fetch --depth=1 origin 1b13c0fa9cb8c10c20f45236eaa286a4535a7aa2
git checkout --detach FETCH_HEAD
pnpm install --frozen-lockfile
pnpm --filter @manyfold-lands/rehearsal start
```

Open <http://127.0.0.1:3000/> in three tabs on this computer. Choose one job per tab. Fit the first span, weave once, load two planks and one rope, deliver and fit again. Stop with Ctrl+C. Restart in the same directory to recover the shared cart. Three automated Chromium tabs completed this route and the rest of the bridge. We have no observations from human players.

**Skip to the flood** · Stop the host first. From the same repository root start a separate council save.

```sh
pnpm --filter @manyfold-lands/rehearsal council
```

1. Open the same address. Choose **Build the port**. Hand the next shift to a friend. Carry six stone inland in two trips and send six timber to the coast in one.
2. Use four coastal timber for the earlier pledge or the missing route. A third crew needs two trips by ford or one by bridge. Two timber remain loose either way.
3. Select **Try the other charter** in the private replay. Make one trip. Ask the local planner to finish, inspect the suggestion and undo it. Export a playable HTML copy without an account or MCP. No replay move goes to the town.

See [the handoff exercises](docs/plan/inheritance.md) for correcting bad advice, carrying an unfinished order offline and comparing histories. These short rehearsals compress generations into decisions. They do not simulate a full season.

## How to run

For the baseline on main, use Node.js 22 or newer and pnpm 12.15.0. From a shell with Git installed, run the following once.

```sh
git clone https://github.com/thepianistdirector/manyfold-lands.git
cd manyfold-lands
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
```

Expect the simulation, server and client packages to pass. On a checkout containing the new field guide, run `node scripts/check-quarter.mjs` to verify all 37 linked briefs. These commands exit after checking the workspace. There is no `pnpm dev` command yet.

## Where the crossing leads

In Q1, [37 quests](docs/plan/quarter-1.md) lead to a six-span crossing in about 45 minutes. Then come a town that survives a flood, a kit for community hosts and a season history anyone can play. By 2036 we want strangers to inherit a civilisation and test the decisions that shaped it. These are [targets](ROADMAP.md). Check [merged progress](PROGRESS.md) and the [Tanduna board](https://tanduna.com/projects/manyfold-lands#roadmap-waves) separately.

We design for a 2D browser tab and a community-run region of 16–32 players. No pay-to-win, NFTs, speculative land sales, global shard, heavy 3D or PvP griefing. Light cooperative defence is planned for year one. Contributions are [AGPL-3.0](LICENSE).

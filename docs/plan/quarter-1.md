# Quarter 1 plan: the first playable bridge (December 2026 to February 2027)

By March 1, 2027 a group of people should be able to open a link, pick a role (Builder, Courier or Fabricator) and build the six-part riverside bridge together in their browsers. This page lists every quest planned for the quarter, in six two-week waves. Each wave ends with one thing that is true once it is done.

Every quest is published on the [Tanduna roadmap](https://tanduna.com/projects/manyfold-lands/roadmap) with its full work instructions, acceptance criteria, allowed paths and the exact command that checks it. Size S quests change at most 300 lines; size M quests at most 600. Start a quest only after the quests it depends on have merged.

Totals: 6 waves, 52 quests (31 size S, 21 size M). The two riverside design quests (ML-Q01 role cards and playtest checklist, ML-Q02 missing-role rules) were published earlier as their own wave and run alongside wave 1.

## Wave 1 · Dec 8–21: Materials never vanish

**True once done:** the game's rules engine stores, moves, crafts and saves materials, and tests prove nothing is ever duplicated or lost.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q13 | Describe the riverside world: materials, depots, players and the starting stock | S | none |
| ML-Q14 | Move materials between depots and players without losing any | M | ML-Q13 |
| ML-Q15 | Make every command safe to retry | M | ML-Q14 |
| ML-Q16 | Mill planks and weave rope at the Workshop | S | ML-Q15 |
| ML-Q56 | Keep a readable record of every material movement | S | ML-Q15, ML-Q16 |
| ML-Q17 | Return a disconnected player's load to a depot | S | ML-Q15 |
| ML-Q18 | Save and load the world, and refuse broken saves | M | ML-Q15, ML-Q17 |
| ML-Q19 | Prove conservation with 200 random command sequences | M | ML-Q15, ML-Q16, ML-Q17 |
| ML-Q55 | Write a one-page 'how to play' guide for newcomers | S | none |

## Wave 2 · Dec 22–Jan 4: The bridge can be built together

**True once done:** several players pool materials into the six-part bridge, every refusal is explained, and the opening enters the world's history.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q20 | Model the six bridge segments and their costs | S | ML-Q18 |
| ML-Q21 | Let several builders pool materials into one segment | M | ML-Q20, ML-Q15 |
| ML-Q58 | Show who helped build each bridge segment | S | ML-Q21, ML-Q18 |
| ML-Q22 | Explain every refused building action | S | ML-Q21 |
| ML-Q59 | Let builders take back materials from an unfinished segment | S | ML-Q21, ML-Q22 |
| ML-Q23 | Switch roles to cover a missing one | S | ML-Q21, ML-Q16 |
| ML-Q24 | Open the crossing and write it into the world's history | S | ML-Q21 |
| ML-Q25 | Damage and repair bridge segments together | M | ML-Q21, ML-Q24 |
| ML-Q26 | Replay the paper playtests as automated tests | M | ML-Q21, ML-Q23, ML-Q17, ML-Q16 |

## Wave 3 · Jan 5–18: One shared world on a server

**True once done:** up to 32 people share one world on a server, and a dropped connection resumes with nothing lost.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q27 | Define the messages between browser and server | S | ML-Q15 |
| ML-Q28 | Start a WebSocket server that players can join | M | ML-Q27 |
| ML-Q57 | Let a host configure a region with one settings file | S | ML-Q28 |
| ML-Q29 | Apply players' commands on the server and share the result | M | ML-Q28, ML-Q21 |
| ML-Q30 | Limit a region to 32 players and refuse the next politely | S | ML-Q28, ML-Q57 |
| ML-Q31 | Rejoin after a dropped connection with nothing lost | M | ML-Q29 |
| ML-Q32 | Hand a vanished player's load back to the group | S | ML-Q31, ML-Q17, ML-Q57 |
| ML-Q33 | Survive retry storms from flaky connections | S | ML-Q29 |
| ML-Q34 | Save the world to disk and restore it after a restart | M | ML-Q29, ML-Q18, ML-Q57 |

## Wave 4 · Jan 19–Feb 1: The river in a browser tab

**True once done:** the riverside is drawn in the browser and players choose a role, haul, craft and build with the mouse.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q35 | Set up the browser client page | S | ML-Q27 |
| ML-Q36 | Draw the riverside as an isometric map | M | ML-Q35 |
| ML-Q37 | Show players moving around the river | M | ML-Q36, ML-Q29 |
| ML-Q38 | Pick a role and see your load | M | ML-Q37, ML-Q23 |
| ML-Q39 | Haul materials between depots | M | ML-Q38 |
| ML-Q40 | Craft planks and rope at the Workshop | S | ML-Q39 |
| ML-Q41 | Build the bridge and watch it grow | M | ML-Q39, ML-Q22 |
| ML-Q42 | Recover smoothly when the connection drops | S | ML-Q35, ML-Q31 |
| ML-Q60 | Show a short history panel of what happened this session | S | ML-Q36, ML-Q24 |

## Wave 5 · Feb 2–15: Anyone can join in five minutes

**True once done:** a shared link, a clear next step for newcomers, a safe nickname, keyboard play and readable colors.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q43 | Show newcomers one clear next step | M | ML-Q38, ML-Q41 |
| ML-Q44 | Play with the keyboard alone | M | ML-Q39, ML-Q40, ML-Q41 |
| ML-Q45 | Make every status readable without color | S | ML-Q41 |
| ML-Q46 | Celebrate the crossing and show who built it | S | ML-Q41, ML-Q24, ML-Q60 |
| ML-Q47 | Run a local game with one command | S | ML-Q35, ML-Q28 |
| ML-Q48 | Join a session from a shared link | S | ML-Q35 |
| ML-Q61 | Let players choose a safe public nickname | S | ML-Q28, ML-Q35 |
| ML-Q62 | Teach each role with a 30-second first-time tip | S | ML-Q38 |

## Wave 6 · Feb 16–Mar 1: Ready for the first real sessions

**True once done:** a full simulated session, a 32-player soak test, a hosting guide and an honest playtest kit are ready.

| Quest | What it does | Size | Depends on |
|---|---|---|---|
| ML-Q49 | Test the server with 32 simulated players reconnecting | M | ML-Q31, ML-Q32, ML-Q33 |
| ML-Q50 | Measure server speed and bandwidth | M | ML-Q49 |
| ML-Q51 | Write the guide for hosting a public session | S | ML-Q34, ML-Q47 |
| ML-Q52 | Prepare the facilitated playtest kit | S | none |
| ML-Q53 | Create the honest playtest report template | S | ML-Q52 |
| ML-Q54 | Prepare the v0.1 release checklist | S | ML-Q49, ML-Q51, ML-Q53 |
| ML-Q63 | Run a full simulated 45-minute session end to end | M | ML-Q29, ML-Q24, ML-Q32 |
| ML-Q64 | Keep the game page small enough for a cheap laptop | S | ML-Q35 |

## Rules for every quest

- Read [`AGENTS.md`](../../AGENTS.md) and the [validation skill](../../.agents/skills/manyfold-lands-validation/SKILL.md) first.
- Write a failing test first for new behaviour, then make it pass. One scoped PR per quest, naming its ID.
- Results from simulated players are labeled as simulated and never presented as sessions with real people.

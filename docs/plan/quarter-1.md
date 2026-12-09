# Quarter 1 plan: the first playable bridge (December 2026 to February 2027)

By March 1, 2027 a group of people should be able to open a link, pick a role (Builder, Courier or Fabricator) and build the six-part riverside bridge together in their browsers. This page lists every quest planned for the quarter, in six two-week waves. Each wave ends with one thing that is true once it is done.

Every quest is published on the [Tanduna roadmap](https://tanduna.com/projects/manyfold-lands/roadmap) with its full work instructions, acceptance criteria, allowed paths and the exact command that checks it. Each quest has a changed-line target: 300 for size S, 600 for size M and 900 or 1000 for size L. A PR that needs more says why in a "Size justification" section. Start a quest only after the quests it depends on have merged.

Totals: 6 waves, 37 quests (4 size S, 22 size M, 11 size L). This plan was re-made on 2026-12-09 with fewer, bigger quests: it replaces the earlier 54 quests (ML-Q01, ML-Q02 and ML-Q13 to ML-Q64), which are closed on Tanduna as moved to this plan. The "Replaces" column shows where each earlier quest went. The earlier bridge damage and repair quest (ML-Q25) moved to the second quarter's cooperative defense work.

## Wave 1 · Dec 8–21: Materials never vanish

**True once done:** the game's rules engine stores, moves, crafts and saves materials, and tests prove nothing is ever duplicated or lost.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q65 | Materials move between depots and players without ever being lost | L | none | ML-Q13, ML-Q14 |
| ML-Q66 | Every command is safe to retry, proven by 200 random command sequences | L | ML-Q65 | ML-Q15, ML-Q19 |
| ML-Q67 | Fabricators mill planks and weave rope at the Workshop | S | ML-Q66 | ML-Q16 |
| ML-Q68 | A community can stop its world and resume it exactly where it was | M | ML-Q66 | ML-Q18 |
| ML-Q69 | Newcomer and facilitator design pack: role cards, fallback matrix and a how-to-play page | M | none | ML-Q01, ML-Q02, ML-Q55 |

## Wave 2 · Dec 22–Jan 4: The bridge can be built together

**True once done:** several players pool materials into the six-part bridge, every refusal is explained, and the opening enters the world's history.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q70 | Several builders build the six-segment bridge together | L | ML-Q68, ML-Q66 | ML-Q20, ML-Q21 |
| ML-Q71 | The world keeps a public history: who moved materials, who built each segment, and when the crossing opened | L | ML-Q67, ML-Q70 | ML-Q56, ML-Q58, ML-Q24 |
| ML-Q72 | Every refused action explains itself, and a mistaken contribution can be taken back | M | ML-Q70, ML-Q71 | ML-Q22, ML-Q59 |
| ML-Q73 | Anyone can switch roles to cover a missing one | S | ML-Q70, ML-Q67 | ML-Q23 |

## Wave 3 · Jan 5–18: One shared world on a server

**True once done:** up to 32 people share one world on a server, and a dropped connection resumes with nothing lost.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q74 | Players can join one shared world on a WebSocket server | L | ML-Q66 | ML-Q27, ML-Q28 |
| ML-Q75 | A host sets up a region in one settings file, and the 33rd player is refused politely | M | ML-Q74 | ML-Q57, ML-Q30 |
| ML-Q76 | Every player sees the same outcome for every action, even on flaky connections | L | ML-Q74, ML-Q70, ML-Q71 | ML-Q29, ML-Q33 |
| ML-Q77 | A player whose Wi-Fi drops comes back as the same player with nothing lost | M | ML-Q76, ML-Q75, ML-Q78 | ML-Q31 |
| ML-Q78 | A player who leaves for good hands their load back to the group | M | ML-Q76, ML-Q75 | ML-Q17, ML-Q32 |
| ML-Q79 | A community's world survives a server restart or crash | M | ML-Q76, ML-Q68, ML-Q75 | ML-Q34 |

## Wave 4 · Jan 19–Feb 1: The river in a browser tab

**True once done:** the riverside is drawn in the browser and players choose a role, haul, craft and build with the mouse.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q80 | The riverside opens in a browser tab with nothing to install | L | ML-Q74 | ML-Q35, ML-Q36, ML-Q64 |
| ML-Q81 | Players see each other moving and working along the river | M | ML-Q80, ML-Q76 | ML-Q37 |
| ML-Q82 | Players always know their role, what they carry and what the bridge needs next | M | ML-Q81, ML-Q73 | ML-Q38 |
| ML-Q83 | Couriers haul and Fabricators craft with a couple of clicks | L | ML-Q82 | ML-Q39, ML-Q40 |
| ML-Q84 | Builders add materials and everyone watches the bridge grow | M | ML-Q83, ML-Q72 | ML-Q41 |
| ML-Q85 | A dropped connection feels like a short pause, not a crash | S | ML-Q80, ML-Q77 | ML-Q42 |
| ML-Q86 | The riverside looks like a place worth spending 45 minutes in | M | ML-Q80 | new |

## Wave 5 · Feb 2–15: Anyone can join in five minutes

**True once done:** a shared link, a clear next step for newcomers, a safe nickname, keyboard play and readable colors.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q87 | Players read what happened this session and celebrate the crossing with the names of who built it | M | ML-Q84, ML-Q71 | ML-Q60, ML-Q46 |
| ML-Q88 | A newcomer learns their role in 30 seconds and always sees one useful next step | L | ML-Q82, ML-Q84, ML-Q69 | ML-Q62, ML-Q43 |
| ML-Q89 | The whole session can be played with the keyboard alone | M | ML-Q83, ML-Q84 | ML-Q44 |
| ML-Q90 | Every status reads without colour | S | ML-Q84 | ML-Q45 |
| ML-Q91 | Friends join the same world from one shared link, under a safe nickname | M | ML-Q80, ML-Q74 | ML-Q48, ML-Q61 |
| ML-Q92 | Players coordinate with map pings like 'need planks here' instead of free chat | M | ML-Q76, ML-Q81 | new |
| ML-Q93 | The game plays on touch screens: tablets and touch Chromebooks | M | ML-Q83, ML-Q84 | new |
| ML-Q94 | Short sound cues confirm every action, with a visible equivalent and one mute | M | ML-Q83, ML-Q84, ML-Q87 | new |

## Wave 6 · Feb 16–Mar 1: Ready for the first real sessions

**True once done:** a full simulated session, a 32-player soak test, a hosting guide and an honest playtest kit are ready.

| Quest | What it does | Size | Depends on | Replaces |
|---|---|---|---|---|
| ML-Q95 | Anyone can run a game locally with one command and host a public session from one guide | M | ML-Q80, ML-Q74, ML-Q79, ML-Q75 | ML-Q47, ML-Q51 |
| ML-Q96 | A full region of 32 stays consistent through drops and retries, with measured speed and bandwidth | L | ML-Q77, ML-Q78, ML-Q76 | ML-Q49, ML-Q50 |
| ML-Q97 | The first real sessions are run, reported and judged the same way every time | M | ML-Q96, ML-Q95, ML-Q69 | ML-Q52, ML-Q53, ML-Q54 |
| ML-Q98 | Scripted players finish the whole 45-minute session on the real server, matching the paper playtests | L | ML-Q76, ML-Q71, ML-Q78, ML-Q73 | ML-Q26, ML-Q63 |
| ML-Q99 | A host can start a fresh session, pause and end it without restarting the server | M | ML-Q75, ML-Q79 | new |
| ML-Q100 | Facilitators watch a session from an observer view without taking part | M | ML-Q76, ML-Q81, ML-Q75 | new |
| ML-Q101 | The first facilitated sessions with real newcomers are run and honestly reported | M | ML-Q97, ML-Q95, ML-Q88 | new |

## Rules for every quest

- Read [`AGENTS.md`](../../AGENTS.md) and the [validation skill](../../.agents/skills/manyfold-lands-validation/SKILL.md) first.
- Write a failing test first for new behaviour, then make it pass. One scoped PR per quest, naming its ID.
- Results from simulated players are labeled as simulated and never presented as sessions with real people.

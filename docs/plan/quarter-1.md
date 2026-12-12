# Riverside field guide · December 8 to March 1

[Current board](https://tanduna.com/projects/manyfold-lands#roadmap-waves) · [Year plan](../../ROADMAP.md) · [Contribution rules](../../CONTRIBUTING.md)

All 37 quests belong to Q1. The December 12 UTC board check found **two available**, ML-Q65 and ML-Q69, **35 waiting** and **zero complete**. All 37 entries reported READY. Availability also depends on prerequisites and existing claims. The 54 moved entries stay in history. [Publication data](../../tanduna/quarter-plan.json) maps 53 predecessors. ML-Q25 moves to Q2.

**Before starting** open the linked quest and check its revision, claim, base, permitted model and skill. The saved base was ccc3a25. Main had advanced to f11df6ff. Resolve drift with a maintainer before taking a saved task. Wait for dependencies to merge. Keep a single PR within the paths and line target below. Explain an overage under “Size justification”. The complete linked acceptance criteria remain binding.

**Reading these cards** — Each start and check is a focused review exercise. All paths outside scope are excluded. Run the command from the repository root once prerequisites land. Extra sequencing suggestions are proposals only. They do not change the published graph.

The [next-generation exercises](inheritance.md) use these demos as checkpoints. They add no claim, prerequisite, art commitment or extra acceptance gate to the published work.

## Wave 1 · Dec 8–21: Materials never vanish

**Demo** — Pack a load, refuse an extra item, craft, save and reopen with identical counts. Teach the route with three role cards.

### [ML-Q65](https://tanduna.com/projects/manyfold-lands/quests/tsk_70a6623316e74bec6f70db1496db0ad2) · Keep every load intact

Requires none. L · 900 lines. Replaces ML-Q13, ML-Q14.

- **Start** — Move four timber from West Yard to a Courier, then try another three.
- **Check** — Expect four carried and 20 left after the refusal. Count all four materials across every holder.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Crafting and the command ledger. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q66](https://tanduna.com/projects/manyfold-lands/quests/tsk_b8bd0772e02e17936cd62fd474f81cac) · Make a retry harmless

Requires ML-Q65. L · 1000 lines. Replaces ML-Q15, ML-Q19.

- **Start** — Retry an empty pickup after restocking it.
- **Check** — Require the same refusal. Run 200 × 50 seeded steps with a test-only recipe oracle, then repeat against real craft in Q67.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Production recipes and network retries. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q67](https://tanduna.com/projects/manyfold-lands/quests/tsk_83768383d18a9309911ca775f47074f6) · Choose planks or rope

Requires ML-Q66. S · 300 lines. Replaces ML-Q16.

- **Start** — Give the Workshop two timber and mill once.
- **Check** — The two new planks preclude weaving. Retry that mill and check the seeded craft cases against the real ledger.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — New recipes and courier controls. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q68](https://tanduna.com/projects/manyfold-lands/quests/tsk_4ea9f6bb7fd5da795dd69d01bbafe94e) · Return to the same shift

Requires ML-Q66. M · 600 lines. Replaces ML-Q18.

- **Start** — Save immediately after a refused twentieth command.
- **Check** — Load, retry and compare the next accepted result. Reject a missing cap without touching live state.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Disk rotation and server restarts. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q69](https://tanduna.com/projects/manyfold-lands/quests/tsk_a42bffe8f67bcd0067173975536fb85e) · Teach the handoff

Requires none. M · 600 lines. Replaces ML-Q01, ML-Q02, ML-Q55.

- **Start** — Ask a reader to plan the first load from the starter counts.
- **Check** — Replay each missing role and show exactly one return of four timber. Have a new reader explain the route.
- **Scope** — `docs/design/role-cards.md`, `docs/design/playtest-checklist.md`, `docs/design/role-fallback-matrix.md`, `docs/players/how-to-play.md`
- **Exclude** — Client code and claims about human play. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `git diff --check origin/main...HEAD && test -s docs/design/role-cards.md && test -s docs/design/playtest-checklist.md && test -s docs/design/role-fallback-matrix.md && test -s docs/players/how-to-play.md`

## Wave 2 · Dec 22–Jan 4: The bridge can be built together

**Demo** — Let two Builders race for the last rope. Undo an unfinished contribution, cover a missing role and open the crossing once.

### [ML-Q70](https://tanduna.com/projects/manyfold-lands/quests/tsk_8f6ace0f6f742773f3a1bc7e806251bc) · Share a pier

Requires ML-Q68, ML-Q66. L · 900 lines. Replaces ML-Q20, ML-Q21.

- **Start** — Give two Builders a claim on the last rope of segment one in the same tick.
- **Check** — One finishes it. The other keeps the rope. Reload and compare contributions.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Repair and landmark presentation. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q71](https://tanduna.com/projects/manyfold-lands/quests/tsk_c3a54d09b44d4e676905f85a57d541bd) · Remember who helped

Requires ML-Q67, ML-Q70. L · 900 lines. Replaces ML-Q56, ML-Q58, ML-Q24.

- **Start** — Log a haul, craft and joint build, then repeat the last command.
- **Check** — Check a single crossing entry at segment six. Inspect exported text for private IDs.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Withdrawal policy and the history panel. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q72](https://tanduna.com/projects/manyfold-lands/quests/tsk_6f9f5febf0927dc9f79296ece91f4acb) · Undo a mistake

Requires ML-Q70, ML-Q71. M · 600 lines. Replaces ML-Q22, ML-Q59.

- **Start** — Have a second Builder try to withdraw the first Builder’s plank.
- **Check** — Refuse the stranger, return the owner's plank once, then lock the finished pier.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Undo after completion and replacing history. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

### [ML-Q73](https://tanduna.com/projects/manyfold-lands/quests/tsk_a1fa20a34fe81dc2eced4f04419f501e) · Cover a missing job

Requires ML-Q70, ML-Q67. S · 300 lines. Replaces ML-Q23.

- **Start** — Switch the starting Courier to Fabricator and immediately try to weave.
- **Check** — Check the cooldown boundary and replay the switch. Complete a solo route.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`
- **Exclude** — Map position checks. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/sim typecheck && pnpm --filter @manyfold-lands/sim test`

## Wave 3 · Jan 5–18: One shared world on a server

**Demo** — Drop a loaded Courier. Rejoin before grace, repeat after expiry and restart from the last good save.

### [ML-Q74](https://tanduna.com/projects/manyfold-lands/quests/tsk_75662c9a406e182f8ba54c0f5d92f0d2) · Meet on one bank

Requires ML-Q66. L · 900 lines. Replaces ML-Q27, ML-Q28.

- **Start** — Connect two clients to a server on an ephemeral port.
- **Check** — Compare snapshots after both joins and reject an oversized frame before parsing.
- **Scope** — `packages/server/package.json`, `packages/server/src/`, `packages/server/test/`, `pnpm-lock.yaml`
- **Exclude** — Session recovery and public hosting. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

### [ML-Q75](https://tanduna.com/projects/manyfold-lands/quests/tsk_8a2dfbab04eeb77cf44addbf55c42758) · Make room for 32

Requires ML-Q74. M · 600 lines. Replaces ML-Q57, ML-Q30.

- **Start** — Start with a cap of one, fill it, then disconnect.
- **Check** — Check that a second join succeeds only after the slot frees. Repeat at 32.
- **Scope** — `packages/server/src/`, `packages/server/test/`
- **Exclude** — Observer slots and identity recovery. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

### [ML-Q76](https://tanduna.com/projects/manyfold-lands/quests/tsk_15f0c4f0f534d8d45429be8c86bf4a22) · See the same work

Requires ML-Q74, ML-Q70, ML-Q71. L · 900 lines. Replaces ML-Q29, ML-Q33.

- **Start** — Send one pickup twenty times from one of three clients.
- **Check** — Count one change and match all replicas. Let a second actor reuse the ID independently.
- **Scope** — `packages/server/src/`, `packages/server/test/`
- **Exclude** — Client interpolation and save files. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

Proposed additional prerequisites — ML-Q73, ML-Q72. The live command route needs role checks and refusal messages.

### [ML-Q77](https://tanduna.com/projects/manyfold-lands/quests/tsk_3a9b9090a313d3d268776e433175ff7a) · Come back mid-haul

Requires ML-Q76, ML-Q75, ML-Q78. M · 600 lines. Replaces ML-Q31.

- **Start** — Disconnect a loaded Courier at time zero to start the grace period. Keep the server running and advance the clock to just before expiry.
- **Check** — Reconnect with the same token. Advance past the original deadline and verify the Courier still holds the load exactly once. In a separate run, reject an expired token.
- **Scope** — `packages/server/src/`, `packages/server/test/`
- **Exclude** — Recovery of identity across restarts. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

### [ML-Q78](https://tanduna.com/projects/manyfold-lands/quests/tsk_730bd84b0483c853df034ad8039881c7) · Return an abandoned load

Requires ML-Q76, ML-Q75. M · 600 lines. Replaces ML-Q17, ML-Q32.

- **Start** — Disconnect with four timber and advance a fake clock past grace.
- **Check** — Count four at West Yard once and refuse a second reclaim. Keep in-time rejoin for Q77.
- **Scope** — `packages/sim/src/`, `packages/sim/test/`, `packages/server/src/`, `packages/server/test/`
- **Exclude** — Session token issuance. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q79](https://tanduna.com/projects/manyfold-lands/quests/tsk_67c16329ae85484373b120225bd1011a) · Recover from a broken save

Requires ML-Q76, ML-Q68, ML-Q75. M · 600 lines. Replaces ML-Q34.

- **Start** — Truncate the newest of two test saves.
- **Check** — Keep the damaged file, load the previous world and inspect both for tokens.
- **Scope** — `packages/server/src/`, `packages/server/test/`
- **Exclude** — Production data and player authentication. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

Proposed additional prerequisites — ML-Q78. Persist disconnect and reclaim state before testing a restart.

## Wave 4 · Jan 19–Feb 1: The river in a browser tab

**Demo** — Use two tabs. Deliver planks, see the same pier fill and reconnect to a matching view.

### [ML-Q80](https://tanduna.com/projects/manyfold-lands/quests/tsk_e243108e6b49b6cd577bab2016d8ddea) · Find the river

Requires ML-Q74. L · 1000 lines. Replaces ML-Q35, ML-Q36, ML-Q64.

- **Start** — Project each map tile to screen coordinates and back.
- **Check** — Resize, reconnect and check the compressed bundle limit including a failing size fixture.
- **Scope** — `packages/client/README.md`, `packages/client/index.html`, `packages/client/package.json`, `packages/client/src/`, `packages/client/test/`, `packages/client/vite.config.ts`, `packages/sim/src/`, `packages/sim/test/`, `pnpm-lock.yaml`
- **Exclude** — Movement and click actions. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test && pnpm --filter @manyfold-lands/client build`

### [ML-Q81](https://tanduna.com/projects/manyfold-lands/quests/tsk_545331786b4266de0436dd89d4520f74) · Walk to work

Requires ML-Q80, ML-Q76. M · 600 lines. Replaces ML-Q37.

- **Start** — Ask two tabs to follow a move to the last valid tile.
- **Check** — Compare final positions and reject the next tile outside the map.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`, `packages/sim/src/`, `packages/sim/test/`, `packages/server/src/`, `packages/server/test/`
- **Exclude** — Role selection and sprite production. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q82](https://tanduna.com/projects/manyfold-lands/quests/tsk_dbb8d9ac656781ac4a8a9c068e9078d1) · Read the shortage

Requires ML-Q81, ML-Q73. M · 600 lines. Replaces ML-Q38.

- **Start** — Replay a role change and a one-rope shortage on a fake socket.
- **Check** — Compare both views with the authoritative payload during cooldown.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Server rules and tutorial copy. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q83](https://tanduna.com/projects/manyfold-lands/quests/tsk_f6bb5067be2a0ae580e1b5f15df20381) · Deliver a batch

Requires ML-Q82. L · 900 lines. Replaces ML-Q39, ML-Q40.

- **Start** — Pick up six timber, drop them and withhold the acknowledgement.
- **Check** — Retry with the same ID. Show unchanged stock on refusal and exact yields on craft.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Construction controls. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q84](https://tanduna.com/projects/manyfold-lands/quests/tsk_dbff440589d2fcae9f56394dae9e32e1) · Watch the next span open

Requires ML-Q83, ML-Q72. M · 600 lines. Replaces ML-Q41.

- **Start** — Replay a second Builder finishing a partly filled pier.
- **Check** — Check both views advance once and a locked span names its prerequisite.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — History and new building rules. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q85](https://tanduna.com/projects/manyfold-lands/quests/tsk_3c3cd8fea1063374b2a5fc1982862c54) · Keep the tab through a drop

Requires ML-Q80, ML-Q77. S · 300 lines. Replaces ML-Q42.

- **Start** — Interrupt the socket with a loaded Courier.
- **Check** — Replace stale counts on rejoin inside ten seconds and check the token stays in memory.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Server grace policy. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q86](https://tanduna.com/projects/manyfold-lands/quests/tsk_75eb8f7be1dabc89453c43e868babc0e) · Read the bank in silhouette

Requires ML-Q80. M · 600 lines. Replaces no previous quest.

- **Start** — Draw the three roles in greyscale over one river tile.
- **Check** — Match every sprite reference, inspect fallback shapes and rerun the bundle budget.
- **Scope** — `packages/client/src/`, `packages/client/test/`
- **Exclude** — Third-party art and movement logic. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test && pnpm --filter @manyfold-lands/client build`

Proposed additional prerequisites — ML-Q81. Verify the moving player silhouettes against the real renderer.

## Wave 5 · Feb 2–15: Anyone can join in five minutes

**Demo** — Send a friend a link. Find a job, ask for rope and complete a handoff with keyboard, touch and sound off.

### [ML-Q87](https://tanduna.com/projects/manyfold-lands/quests/tsk_c14544f2940f00c3bb6618fd125a9447) · Read the crossing story

Requires ML-Q84, ML-Q71. M · 600 lines. Replaces ML-Q60, ML-Q46.

- **Start** — Feed the panel 21 events ending with a crossing.
- **Check** — Check the latest 20, dismiss and reopen the celebration and scan for private identifiers.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Server logging. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q88](https://tanduna.com/projects/manyfold-lands/quests/tsk_6e313885c7d110c4efedbdc00e8e8afb) · Learn by doing

Requires ML-Q82, ML-Q84, ML-Q69. L · 900 lines. Replaces ML-Q62, ML-Q43.

- **Start** — Show a new Courier one route to a missing plank.
- **Check** — Complete the delivery and check the hint changes. Reopen the card by keyboard.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Changing recipes or hiding refusals. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q89](https://tanduna.com/projects/manyfold-lands/quests/tsk_cb5d7c09dbe52538fde2d229b57e5d84) · Finish with the keyboard

Requires ML-Q83, ML-Q84. M · 600 lines. Replaces ML-Q44.

- **Start** — Put the mouse aside before joining.
- **Check** — Haul, craft and build through visible focus stops and compare help with the shortcut table.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Touch gestures. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q90](https://tanduna.com/projects/manyfold-lands/quests/tsk_7bbb56b3d5d31d0761e7f68727c710e4) · Read without colour

Requires ML-Q84. S · 300 lines. Replaces ML-Q45.

- **Start** — Render a locked span and a partly built one in greyscale.
- **Check** — Compare shape parameters and measure key foreground pairs at 4.5 to 1 or higher.
- **Scope** — `packages/client/src/`, `packages/client/test/`, `packages/client/index.html`
- **Exclude** — Role rule changes. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q91](https://tanduna.com/projects/manyfold-lands/quests/tsk_19d0b197493a50b48538917e3951ce75) · Invite a neighbour

Requires ML-Q80, ML-Q74. M · 600 lines. Replaces ML-Q48, ML-Q61.

- **Start** — Copy a link into a fresh tab with a duplicate handle.
- **Check** — Check the suffix, reject invalid input and inspect the URL for tokens.
- **Scope** — `packages/client/index.html`, `packages/client/src/`, `packages/client/test/`, `packages/server/src/`, `packages/server/test/`
- **Exclude** — Multiple regions and chat. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q92](https://tanduna.com/projects/manyfold-lands/quests/tsk_6323cfec9179acd9d854233b706fde0e) · Point out a need

Requires ML-Q76, ML-Q81. M · 600 lines. Replaces no previous quest.

- **Start** — Send a rope request from one of three clients.
- **Check** — Check two recipients, an eight-second lifetime and the two-second rate limit.
- **Scope** — `packages/server/src/`, `packages/server/test/`, `packages/client/src/`, `packages/client/test/`
- **Exclude** — Free text. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q93](https://tanduna.com/projects/manyfold-lands/quests/tsk_801e8e93d27fd14bb40da494183ba7bb) · Haul by touch

Requires ML-Q83, ML-Q84. M · 600 lines. Replaces no previous quest.

- **Start** — Drag across the depot, then tap it at 768 pixels wide.
- **Check** — Require zero actions on drag, at least 44 × 44 CSS pixels per target and a full touch loop.
- **Scope** — `packages/client/src/`, `packages/client/test/`
- **Exclude** — New gestures for game rules. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

### [ML-Q94](https://tanduna.com/projects/manyfold-lands/quests/tsk_dbf72921efc6c11cd770c722df58dced) · Hear a delivery

Requires ML-Q83, ML-Q84, ML-Q87. M · 600 lines. Replaces no previous quest.

- **Start** — Trigger each event with sound muted and storage denied.
- **Check** — Match every cue to a visible change and verify the controls still work.
- **Scope** — `packages/client/src/`, `packages/client/test/`
- **Exclude** — Audio downloads. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/client typecheck && pnpm --filter @manyfold-lands/client test`

## Wave 6 · Feb 16–Mar 1: Ready for the first real sessions

**Demo** — Restore a hosted rehearsal, compare simulated clients and observe two consenting newcomer groups separately.

### [ML-Q95](https://tanduna.com/projects/manyfold-lands/quests/tsk_174c5fa3ce8a74a3196112020328ca9a) · Host a rehearsal

Requires ML-Q80, ML-Q74, ML-Q79, ML-Q75. M · 600 lines. Replaces ML-Q47, ML-Q51.

- **Start** — Start both processes from a clean Linux checkout.
- **Check** — Ask a second host to restore a disposable save from the guide and stop both processes.
- **Scope** — `README.md`, `docs/hosting/riverside-session.md`, `package.json`, `packages/client/package.json`, `packages/server/package.json`, `packages/server/src/`, `pnpm-lock.yaml`
- **Exclude** — Production deployment. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install && pnpm typecheck && pnpm test`

Proposed additional prerequisites — ML-Q84, ML-Q85. A host needs a playable build and reconnect path for the rehearsal.

### [ML-Q96](https://tanduna.com/projects/manyfold-lands/quests/tsk_e12711dc2d6023e52a5d2c882c205643) · Measure a crowded river

Requires ML-Q77, ML-Q78, ML-Q76. L · 900 lines. Replaces ML-Q49, ML-Q50.

- **Start** — Drop eight of 32 simulated clients during a seeded run.
- **Check** — Compare all final hashes and record hardware, duration, latency and bytes. Label all results simulated.
- **Scope** — `packages/server/bench/`, `packages/server/package.json`, `packages/server/src/`, `packages/server/test/`
- **Exclude** — Extrapolating capacity. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm --filter @manyfold-lands/server typecheck && pnpm --filter @manyfold-lands/server test`

### [ML-Q97](https://tanduna.com/projects/manyfold-lands/quests/tsk_97b583d400189d686dc007d7a7a0cb11) · Prepare a fair session

Requires ML-Q96, ML-Q95, ML-Q69. M · 600 lines. Replaces ML-Q52, ML-Q53, ML-Q54.

ML-Q97 supplies the observer template. ML-Q101 covers real newcomer sessions. Reuse the template for later repair comparisons only after v0.1. Keep those results separate.

- **Start** — Make a blank observer sheet for minutes 5, 15 and 45.
- **Check** — Trace every release gate to evidence or mark it unrun. Separate consent and human reports from scripts.
- **Scope** — `docs/playtest/kit.md`, `docs/playtest/report-template.md`, `docs/release/v0.1-checklist.md`, `CHANGELOG.md`
- **Exclude** — Recruitment and invented results. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `git diff --check origin/main...HEAD && test -s docs/playtest/kit.md && test -s docs/playtest/report-template.md && test -s docs/release/v0.1-checklist.md && test -s CHANGELOG.md`

### [ML-Q98](https://tanduna.com/projects/manyfold-lands/quests/tsk_29652f5d456408971f486efa36141551) · Replay both paper runs

Requires ML-Q76, ML-Q71, ML-Q78, ML-Q73. L · 900 lines. Replaces ML-Q26, ML-Q63.

- **Start** — Encode the first turn as ordered actions with exact balances.
- **Check** — Check A at T13 and B at T18. Preserve any mismatch as a pending case with a linked issue per brief.
- **Scope** — `packages/sim/test/`, `packages/server/test/`
- **Exclude** — Changing paper evidence to fit the engine. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q99](https://tanduna.com/projects/manyfold-lands/quests/tsk_a8092c50b2cfcba731c4f3d689f2d1b3) · Pause for the group

Requires ML-Q75, ML-Q79. M · 600 lines. Replaces no previous quest.

- **Start** — Pause a disposable loaded world and attempt a delivery.
- **Check** — Freeze ticks and refuse the action. Resume, archive on reset and read the old save.
- **Scope** — `packages/server/src/`, `packages/server/test/`, `packages/server/package.json`, `packages/client/src/`, `packages/client/test/`
- **Exclude** — Operating a live region. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q100](https://tanduna.com/projects/manyfold-lands/quests/tsk_ca107d08e35c18ff1bfcf191f4aa577c) · Watch without taking a place

Requires ML-Q76, ML-Q81, ML-Q75. M · 600 lines. Replaces no previous quest.

- **Start** — Join a full test world with an observer code.
- **Check** — Compare two changing loads, reject all observer actions and verify capacity is unchanged.
- **Scope** — `packages/server/src/`, `packages/server/test/`, `packages/client/src/`, `packages/client/test/`
- **Exclude** — Public spectators and private identity display. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `pnpm install --frozen-lockfile && pnpm typecheck && pnpm test`

### [ML-Q101](https://tanduna.com/projects/manyfold-lands/quests/tsk_f16d57ff44994842ac7e722217ecccfd) · Listen to newcomers

Requires ML-Q97, ML-Q95, ML-Q88. M · 600 lines. Replaces no previous quest.

- **Start** — Prepare two empty records using the consented session template.
- **Check** — With authorisation run two groups of at least three real newcomers. Report stalls, first actions and linked findings separately.
- **Scope** — `docs/playtest/reports/first-sessions.md`
- **Exclude** — Using bots as participants or collecting personal data. Also exclude `LICENSE`, `.github/workflows/`, `tanduna/`.
- **Verify** — `git diff --check origin/main...HEAD && test -s docs/playtest/reports/first-sessions.md`

Proposed additional prerequisites — ML-Q85, ML-Q91, ML-Q98. Run the scripted rehearsal and check invite and reconnect flows before involving newcomers.

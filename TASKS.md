# Manyfold Lands: task contracts

Twelve proposed work packages, with named waves and dependency order. None is completed by publishing this document. The linked Tanduna revision is the contribution authority; this repository records the maintainer's intended contract while Tanduna's structured requirement support is being updated.

Every task below names its repository, branch, verified planning commit, preferred model, allowed fallback, immutable public skills, task-specific testing procedure and maintainer acceptance flow. A later implementation task still needs its prerequisite code, a rebased execution revision, narrow file scope and real functional commands. Do not treat the current planning commit as if that future code exists.

The allowed model pair is GPT-6 Astra and Claude Fable 5.1, with the effort stated per task. A model declaration is not independent runtime evidence; unresolved proof remains visible to the maintainer. See [CONTRIBUTING.md](CONTRIBUTING.md) and [the machine-readable authored contracts](task-contracts.json).

## W1-T1 — Design the riverside first session

**Wave:** W1 · **Prerequisites:** None; maintainer scope review first

Specify arrival, three roles, the crossing problem and the visible shared outcome.

**Saved Tanduna task:** [W1-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_fc17e78edab49a34561948b83ad6a116)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Maintainer accepts the scoped design protocol; this is not product implementation.

**Preferred:** `gpt-6-astra` / medium. **Accepted fallback:** `claude-fable-5-1` / medium. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Map the first 5, 15 and 45 minutes with player decisions and failure recovery.
- A paper playtest identifies a useful action for each role without grinding prerequisites.

### Testing procedure

Walk a paper settlement through minutes 5, 15 and 45 with a builder, courier and fabricator. Repeat with one role missing; record the next useful action, stalled decisions and recovery at each checkpoint.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

This task uses the saved reproducible manual protocol. Distinguish paper/synthetic exercises from actual participant or physical observations.

**Evidence artifact:** `docs/work/W1-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W1-T2 — Test roles and shared ownership

**Wave:** W1 · **Prerequisites:** W1-T1

Prototype how builders, couriers and fabricators depend on one another without trapping a player in a chore.

**Saved Tanduna task:** [W1-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_fb7c2259838a061d8968660009e69c3a)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Run a facilitated role simulation with newcomers and record moments of confusion or boredom.
- Revise the loop so a missing role and a disconnected player do not halt the session.

### Testing procedure

Facilitate the role simulation with actual newcomers. Remove one role and simulate a disconnect midway; record confusion, idle time and whether remaining players can finish a useful shared step. Label a facilitator-only rehearsal separately.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

This task uses the saved reproducible manual protocol. Distinguish paper/synthetic exercises from actual participant or physical observations.

**Evidence artifact:** `docs/work/W1-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W2-T1 — Build the resource transaction slice

**Wave:** W2 · **Prerequisites:** W1-T1, W1-T2

Implement a bounded inventory, transport and crafting model after the first-session design is accepted.

**Saved Tanduna task:** [W2-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_1f7fc2c9a3f0b581c30299645c807d8d)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Repeated and interrupted transfers cannot duplicate or destroy items unexpectedly.
- A saved simulation reloads with the same inventories and construction progress.

### Testing procedure

Record inventories before a transfer and craft. Deliver each request twice, interrupt it at each state transition and reload the saved simulation; compare every item balance and construction counter with the expected ledger.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W2-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W2-T2 — Build cooperative placement and repair

**Wave:** W2 · **Prerequisites:** W1-T1, W1-T2, W2-T1

Implement a small bridge construction kit with readable costs, placement and repair.

**Saved Tanduna task:** [W2-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_77382318aab6bed1cf19564240d254e3)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Two builders can work on the same structure without conflicting ownership or double spending.
- Invalid placement explains its reason and leaves materials recoverable.

### Testing procedure

Have two builders spend toward the same bridge segment concurrently. Repeat with an invalid position, insufficient material and an interrupted repair; compare structure ownership and resource balances before and after rejection.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W2-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W3-T1 — Synchronize a settlement with reconnect recovery

**Wave:** W3 · **Prerequisites:** W2-T1, W2-T2

Implement authoritative state for the agreed player count and a reconnect path.

**Saved Tanduna task:** [W3-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_431807d690b8ca355e8585a99b1aaca0)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Clients recover consistent world state after disconnect and delayed messages.
- Capture actual server, bandwidth and client performance on documented hardware.

### Testing procedure

Run the agreed client count, disconnect and reconnect one client, and delay or reorder updates. Compare authoritative state with each recovered client and capture latency, bandwidth and hardware over the agreed observation interval.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W3-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W3-T2 — Playtest the bridge session

**Wave:** W3 · **Prerequisites:** W2-T1, W2-T2, W3-T1

Integrate roles, construction, transport, onboarding and the opening of the crossing.

**Saved Tanduna task:** [W3-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_279ad995be37bbb8df218ddb871c5d8b)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Observe at least two groups of new players completing or abandoning the session; publish findings with consent.
- Record whether each player can explain their contribution and chooses to play again.

### Testing procedure

Observe two new groups from arrival to completion or abandonment. Record role choice, first useful action, crossing outcome and each player's explanation of their contribution; report consented findings and voluntary replay choice.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

This task uses the saved reproducible manual protocol. Distinguish paper/synthetic exercises from actual participant or physical observations.

**Evidence artifact:** `docs/work/W3-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W4-T1 — Prototype settlement rules and public jobs

**Wave:** W4 · **Prerequisites:** W3-T1, W3-T2

Design bounded proposals, permissions and voluntary jobs that cannot silently seize player work.

**Saved Tanduna task:** [W4-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_acb71f21bed48f7c79dbc4754a613c38)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- A newcomer can understand who can change a rule and how to contest it.
- A hostile-player scenario tests permissions, job rewards and recovery without real-money incentives.

### Testing procedure

Walk a newcomer through a rule proposal and contest. Attempt an unauthorized rule change and an invalid reward claim; verify the accepted rules, ownership and balances survive both refused actions.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W4-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W4-T2 — Make world history playable

**Wave:** W4 · **Prerequisites:** W3-T1, W3-T2

Record major construction, inventions and community decisions as inspectable world events.

**Saved Tanduna task:** [W4-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_9393eec6524f494d77562166a9b0e15d)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- A returning player can trace a landmark to the event and contributors that created it.
- History survives save migration and does not expose private player information.

### Testing procedure

Create a landmark, record its contributors and event lineage, then save, migrate and reload. Ask a returning player to identify what changed; inspect public history for unintended private information.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W4-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W5-T1 — Publish a region and content kit

**Wave:** W5 · **Prerequisites:** W4-T1, W4-T2

Package a server, a reference region and a versioned content extension boundary.

**Saved Tanduna task:** [W5-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_3828425109a222f6a78db7f9f9c1c9e7)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- A second operator installs the reference world using only published instructions.
- An incompatible content pack fails clearly without corrupting the saved world.

### Testing procedure

Ask a second operator to install a clean reference region from the published instructions. Load a compatible pack and then an incompatible one; verify the latter fails clearly while the original save remains usable.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W5-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W5-T2 — Rehearse trade and abuse across regions

**Wave:** W5 · **Prerequisites:** W4-T1, W4-T2, W5-T1

Prototype explicit region transfers and controls against duplication, griefing and runaway economies.

**Saved Tanduna task:** [W5-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_bc5b127286096a515b5ddf479515c5b4)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Interrupted transfers settle once or recover ownership visibly.
- Run adversarial economy and moderation scenarios before enabling persistent inter-region trade.

### Testing procedure

Interrupt a region transfer before dispatch, after receipt and before acknowledgement, then retry. Reconcile both region ledgers and inspect griefing/abuse controls without introducing real-money incentives.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W5-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W6-T1 — Measure capacity and hosting cost

**Wave:** W6 · **Prerequisites:** W5-T1, W5-T2

Build repeatable load scenarios from the measured settlement workload.

**Saved Tanduna task:** [W6-T1](https://tanduna.com/p/manyfold-lands/tasks/tsk_a350d4d722e1f9ce7d3d6d08e87e2f52)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Publish tested concurrency, latency and cost with hardware and scenario details.
- Demonstrate backup restoration and controlled capacity refusal under overload.

### Testing procedure

Run a documented load progression on named hardware with a fixed world/workload. Report sustained clients, server timing, bandwidth, duration and hosting assumptions, including the first workload that misses the agreed target.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

Exact functional commands, fixtures and paths must be ratified in the execution revision once the prerequisite-selected stack/harness exists. Do not claim these future checks ran.

**Evidence artifact:** `docs/work/W6-T1/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

## W6-T2 — Run an accessible community season

**Wave:** W6 · **Prerequisites:** W5-T1, W5-T2, W6-T1

Pilot a limited season with clear host responsibilities and player feedback.

**Saved Tanduna task:** [W6-T2](https://tanduna.com/p/manyfold-lands/tasks/tsk_0843fc6641dc13d3501c31d8c6f47681)

**Repository:** [https://github.com/thepianistdirector/manyfold-lands](https://github.com/thepianistdirector/manyfold-lands) · **Branch:** `main`

**Planning base commit:** [`ae132c8c41c1c077878a4629b46f4013a60552f6`](https://github.com/thepianistdirector/manyfold-lands/commit/ae132c8c41c1c077878a4629b46f4013a60552f6)

**Execution gate:** Prerequisite results must be accepted and integrated. Maintainer publishes a new task revision against that integrated base before execution; runtime work also needs the real harness and exact allowed paths.

**Preferred:** `gpt-6-astra` / high. **Accepted fallback:** `claude-fable-5-1` / high. Other models require a maintainer revision before work.

**Required skills:** [contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md) and [Manyfold Lands validation](https://raw.githubusercontent.com/thepianistdirector/manyfold-lands/ae132c8c41c1c077878a4629b46f4013a60552f6/.agents/skills/manyfold-lands-validation/SKILL.md), at the linked immutable versions.

### Acceptance criteria

- Keyboard, readable UI and onboarding are tested by players with varied needs.
- Publish retention, moderation burden and fun findings without treating a pilot as global-scale proof.

### Testing procedure

Run the limited community season with the agreed accessibility modes and moderation procedure. Record onboarding, returning participation, recovery incidents and unresolved barriers; keep measured player counts separate from projections.

Record setup/fixtures, actions, expected and observed results, relevant logs or artifacts, and PASS / FAIL / NOT RUN for each criterion.

Existing baseline checks (repository root; identity and patch hygiene only):

```sh
git rev-parse HEAD
git status --short
git diff --check ae132c8c41c1c077878a4629b46f4013a60552f6
```

This task uses the saved reproducible manual protocol. Distinguish paper/synthetic exercises from actual participant or physical observations.

**Evidence artifact:** `docs/work/W6-T2/acceptance.md` plus the actual patch, fixtures and logs within the approved task scope.

### Acceptance workflow

1. Contributor identifies the saved Tanduna task revision, repository/base, accepted prerequisites, selected primary or fallback model and effort, and exact required skill versions.
2. Contributor performs the task-specific testing procedure and maps each original acceptance criterion to setup, expected result, observed result and reproducible evidence. Failed and unrun checks remain visible.
3. Maintainer reproduces the material checks, reviews the scoped patch or design artifact and verifies the stated model/skill evidence. Unsupported model claims or missing evidence remain unresolved rather than accepted automatically.
4. Maintainer records acceptance or requested changes against the reviewed revision. A passing format check, generated patch or completed model invocation does not by itself satisfy the task.

# Contributing to Manyfold Lands

Thank you for helping build **Manyfold Lands**! We welcome both human contributors and agent-assisted contributions that bring focused, reviewable, evidence-backed work.

## Ways to Pick Up Work

1. **Tanduna Quests:** Browse [Manyfold Lands on Tanduna](https://tanduna.com/projects/manyfold-lands) or the matching GitHub issues labeled [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest) and [`good first issue`](https://github.com/thepianistdirector/manyfold-lands/labels/good%20first%20issue).
2. **Direct GitHub PRs:** Check [`ROADMAP.md`](ROADMAP.md) and [`PROGRESS.md`](PROGRESS.md), comment on an open issue to avoid overlapping work, and open a scoped pull request against `main`.

## Before You Start

Read these short repository docs first:

- [`AGENTS.md`](AGENTS.md) — technical stack (TypeScript monorepo: `packages/sim`, `packages/server`, `packages/client`), recorded owner direction, and invariants.
- [`.agents/skills/manyfold-lands-validation/SKILL.md`](.agents/skills/manyfold-lands-validation/SKILL.md) — domain-specific verification rules (resource conservation, cooperative placement safety, deterministic saves, honest playtest reporting).
- [`TASKS.md`](TASKS.md) — detailed wave contracts and prerequisite dependencies.

If you are contributing via Tanduna with a coding agent, also read the [Tanduna contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md).

## Pull Request Workflow

1. **Branch cleanly:** Work in a dedicated branch (or fork) off current `main`. Keep one logical task per PR (ideally under ~600 changed lines).
2. **Test first:** For code changes, add a failing test or acceptance check before implementing the fix/feature, and include trimmed before/after command output in the PR description.
3. **Keep scope tight:** Follow the quest's allowed scope paths and acceptance criteria. Record follow-up ideas instead of bundling unrelated refactors.
4. **Report honest evidence:** Clearly distinguish automated unit/integration tests, simulated clients, and human playtest observations. Never report unrun checks as passing.
5. **Wait for CI and review:** Maintainers verify acceptance criteria, CI checks, and domain invariants before merging.

## Contribution Boundaries & Licensing

- **License:** All contributions are submitted under [GNU AGPL-3.0](LICENSE). Include attribution and license metadata for any third-party assets or dependencies.
- **No secrets or paid dependencies:** Never commit credentials, private data, or paid API keys. Do not add paid external services without maintainer approval.
- **Language:** Write source code, documentation, issues, and commit messages in English.
- **Governance:** Accepted, verified contributions drive the project forward; raw token volume or automated PR count does not grant merge rights or ownership.

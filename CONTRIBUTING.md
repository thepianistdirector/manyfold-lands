# Contributing to Manyfold Lands

Thank you for helping build **Manyfold Lands**! We welcome both human contributors and agent-assisted contributions that bring focused, reviewable, evidence-backed work.

## Ways to Pick Up Work

1. **Tanduna Tasks & Quests:** Browse [Manyfold Lands on Tanduna](https://tanduna.com/projects/manyfold-lands), the authored wave contracts in [`TASKS.md`](TASKS.md), or open GitHub issues labeled [`quest`](https://github.com/thepianistdirector/manyfold-lands/labels/quest) and [`good first issue`](https://github.com/thepianistdirector/manyfold-lands/labels/good%20first%20issue).
2. **Direct GitHub PRs:** Check [`ROADMAP.md`](ROADMAP.md) and [`PROGRESS.md`](PROGRESS.md), confirm scope with a maintainer in an issue to avoid overlapping work, and open a scoped pull request against `main`.

## Before You Start

Read these short repository docs first:

- [`AGENTS.md`](AGENTS.md) — technical stack (TypeScript monorepo: `packages/sim`, `packages/server`, `packages/client`), recorded owner direction, and invariants.
- [`.agents/skills/manyfold-lands-validation/SKILL.md`](.agents/skills/manyfold-lands-validation/SKILL.md) — domain-specific verification rules (resource conservation, cooperative placement safety, deterministic saves, honest playtest reporting).
- [`TASKS.md`](TASKS.md) & [`task-contracts.json`](task-contracts.json) — authored wave contracts, prerequisites, base commit SHAs, permitted model/effort pairs, and pinned skill versions.

If you are contributing via Tanduna with a coding agent, also read the [Tanduna contribution protocol](https://raw.githubusercontent.com/thepianistdirector/context-harbor/a288bac1ff8bf87fe382ee6bf15ace4c0a090cbd/.agents/skills/tanduna-contribution/SKILL.md).

**Saved-task contract precedence:** For any saved Tanduna task in [`TASKS.md`](TASKS.md) / [`task-contracts.json`](task-contracts.json), that task's specified base commit SHA, permitted model/effort pair, and pinned skill versions govern execution until a maintainer publishes a rebound revision. Do not silently substitute `HEAD`, another model, or lower effort; if prerequisites have landed since the saved commit, request a rebound revision first. Missing required skills, a non-permitted model, unresolved evidence, or failed checks cannot be converted into a passing contribution by self-reporting success.

## Current OpenAI work

Use the exact model ID `gpt-6.3-astra` at high effort or higher for current OpenAI work. Keep original model names on historical evidence. A saved brief keeps its pinned requirements until a maintainer publishes a new revision. Never infer a model or effort from a family name.

The [registry](.github/review-models.json) maps models to providers. Run `python3 scripts/check-review-models.py` to check its keys and family assignments. Approval requires independent evidence on the exact reviewed head. A different model from the author's provider cannot supply cross-family approval. A registry check alone cannot establish authorship, effort or approval.

## Pull Request Workflow

1. **Branch from the right base:** For saved Tanduna tasks, branch from the exact base SHA named in the accepted brief (requesting a maintainer rebind if prerequisites changed). For standalone GitHub issues without a pinned base SHA, branch off current `main`. Keep one logical task per PR (ideally under ~600 changed lines).
2. **Test first:** For code changes, add a failing test or acceptance check before implementing the fix/feature, and include trimmed before/after command output in the PR description.
3. **Keep scope tight:** Follow the quest's allowed scope paths and acceptance criteria. Record follow-up ideas instead of bundling unrelated refactors.
4. **Report honest evidence:** Clearly distinguish automated unit/integration tests, simulated clients, and human playtest observations. Never report unrun checks as passing.
5. **Wait for CI and review:** Maintainers verify acceptance criteria, CI checks, and domain invariants before merging.

## Contribution Boundaries & Licensing

- **License:** All contributions are submitted under [GNU AGPL-3.0](LICENSE). Include attribution and license metadata for any third-party assets or dependencies.
- **No secrets or paid dependencies:** Never commit credentials, private data, or paid API keys. Do not add paid external services without maintainer approval.
- **Language:** Write source code, documentation, issues, and commit messages in English.
- **Governance:** Accepted, verified contributions drive the project forward; raw token volume or automated PR count does not grant merge rights or ownership.

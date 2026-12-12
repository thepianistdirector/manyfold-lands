# Contributing to Manyfold Lands

Start with the [37 active quest cards](docs/plan/quarter-1.md) and the [live board](https://tanduna.com/projects/manyfold-lands#roadmap-waves). Recheck the live revision, claim, prerequisites, scope and evidence before starting. A downloadable brief can say READY while the page is waiting for other work. Only take an available claim through Tanduna with your linked account.

For direct GitHub work, agree scope with the maintainer first. Keep proposals separate from saved submissions. Read [the mandate](AGENTS.md) and [validation guide](.agents/skills/manyfold-lands-validation/SKILL.md). For the current plan run `node scripts/check-quarter.mjs`. The older `scripts/validate-quests.mjs` checks the historical twelve-entry catalog.

[TASKS.md](TASKS.md), [task contracts](task-contracts.json) and [the first catalog](tanduna/quests.json) preserve planning history. Never apply their IDs to new quests. Preserve all pinned requirements for any saved execution, including the live brief’s exclusions, allowed model, effort and skills.

**Saved-task contract precedence:** For any saved Tanduna task in [`TASKS.md`](TASKS.md) / [`task-contracts.json`](task-contracts.json), that task's specified base commit SHA, permitted model/effort pair, and pinned skill versions govern execution until a maintainer publishes a rebound revision. Do not silently substitute `HEAD`, another model, or lower effort; if prerequisites have landed since the saved commit, request a rebound revision first. Missing required skills, a non-permitted model, unresolved evidence, or failed checks cannot be converted into a passing contribution by self-reporting success.

## Pull Request Workflow

1. **Branch from the right base:** For saved Tanduna tasks, branch from the exact base SHA named in the accepted brief (requesting a maintainer rebind if prerequisites changed). For standalone GitHub issues without a pinned base SHA, branch off current `main`. Keep one logical task per PR (ideally under ~600 changed lines).
2. **Test first:** For code changes, add a failing test or acceptance check before implementing the fix/feature, and include trimmed before/after command output in the PR description.
3. **Keep scope tight:** Follow the quest's allowed scope paths and acceptance criteria. Record follow-up ideas instead of bundling unrelated refactors.
4. **Report honest evidence:** Clearly distinguish automated unit/integration tests, simulated clients, and human playtest observations. Never report unrun checks as passing.
5. **Wait for CI and review.** Keep the PR in draft until CI passes and both independent reviewers approve the exact head SHA. Maintainers verify acceptance criteria and domain invariants. Only record completion after verifying the merge.

Choose reviewers from the two provider families independent of the author. Require high effort or higher and verifiable model, provider, effort and commit evidence for each review.

| Author family | Required independent reviewers |
| --- | --- |
| OpenAI author | Opus 5.5 and Gemini 4 Neon |
| Anthropic author | OpenAI Astra and Gemini 4 Neon |
| Google author | OpenAI Astra and Opus 5.5 |

Use the [model registry](.github/review-models.json) at the trusted base commit to check exact IDs. Verify effort and saved task requirements separately. Preserve historical attribution. If the author, model, effort or head cannot be verified, keep the draft open for a maintainer. A proposed registry change cannot validate itself.

## Contribution Boundaries & Licensing

- **License:** All contributions are submitted under [GNU AGPL-3.0](LICENSE). Include attribution and license metadata for any third-party assets or dependencies.
- **No secrets or paid dependencies:** Never commit credentials, private data, or paid API keys. Do not add paid external services without maintainer approval.
- **Language:** Write source code, documentation, issues, and commit messages in English.
- **Governance:** Accepted, verified contributions drive the project forward; raw token volume or automated PR count does not grant merge rights or ownership.

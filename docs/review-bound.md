# Review evidence for Manyfold Lands

This repository adapts the [Build Commons BC-Q73 contract](https://github.com/thepianistdirector/build-commons/blob/83ac4e327a241276479d77bacda5b25272d54f85/.github/review-bound.md) in Python. The trusted default branch supplies all executable code and policy. The registry retains its original shape. [Historical digests](../.github/grouped-reviews.json) live separately. The old dispatch fixtures remain offline regression tests. A dispatch cannot publish a decision.

## Before spending or requesting review

From a clean checkout of the deployed default branch, use Python 3.11+ and GitHub CLI with existing owner access. Set `PR` to the actual open PR number. Give the original author and two proposed independent reviewers in order. For example, for an Astra author run

```sh
python3 -I scripts/review_bound.py preflight "$PR" gpt-6.3-astra@high claude-opus-5-5@high gemini-4-neon@high
```

Stop on any failure. The guard makes read-only queries. It checks the deployed workflow and files, the owner's comment path, the exact plan, a real default-branch run and its status on the live head. The ordinary missing-approvals failure can demonstrate a working consumer. A startup failure cannot. Repeat after a change to the PR, evidence or target and before integrating. A preflight grants no approval.

The [workflow](../.github/workflows/review-bound.yml) wakes on PR conversation comments and completed CI or metadata notifications. The [metadata job](../.github/workflows/review-metadata.yml) has no permissions and executes no PR code. It signals PR edits and branch pushes. After a push, the trusted reader checks each open PR targeting the changed branch against the live tip. A same-repository PR CI notification also wakes dependents of stacked branches that predate the notifier. The consumer reads the live PR, target branch tip and computed merge base, checks the original owner comments again, and writes one `review-bound` status on the actual head. It never checks out the candidate, imports artifacts or uses its proposed policy. Ordinary CI, saved quest requirements, Gauntlet and repository protections remain separate.

## Owner records

Only the verified repository owner can attest original evidence. Preserve exact historical attribution. Each declaration in the PR must appear once as `Built-by: MODEL` and `Built-by-effort: EFFORT`. Current identities are `gpt-6.3-astra`, `claude-opus-5-5` and `gemini-4-neon` at `high` or `xhigh`. Never infer a model or effort from a generic label or replace the historical `gpt-6.2-astra` identity. An undeclared external author cannot use this path.

Use one unedited PR conversation comment per record. Start it with `<!-- review-bound v1 -->` and follow it with one fenced JSON object marked `json`. Keep full reports, personal details, access data and session URLs private. Verify the original reports before attesting anything. Digests identify evidence and cannot prove its contents on their own.

- Bind ordinary votes and final records to `head_sha`, `target_sha` (live target tip), `base_sha` (actual merge base), `pr_body_sha256` (lowercase SHA-256 of the trimmed UTF-8 description), `author_model`, `author_effort` and integer `round` from 1 to 3. Use full commit IDs and full lowercase SHA-256 digests. The reader also checks the exact untrimmed description for changes during verification.
- Ordinary approvals require two independent non-author families. Supply the exact `reviewer_model`, `effort`, `verdict` and a distinct `evidence_sha256` for each vote. An `APPROVE` with findings cannot count. A later objection withdraws that family's vote even if effort is absent. Keep all prior objections. A well-formed vote for an obsolete description, tip or merge base cannot count. Later valid votes can replace it without deleting any records.

The reader stores a short digest of the ordered owner records, the last observed comment ID and the highest invalidated ID in each head's existing status history. An edit or deletion event can also record the lost ID directly. Missing or changed records invalidate ordinary votes through the affected checkpoint and block the historical exception. Only fresh owner votes after that point can count. These checkpoints can only block evidence. They cannot supply approval. A failed history read blocks verification. The guard compares the checkpoint and the current evidence again before integration.

Outside the archive, a `BUILDER_FIXED` record only documents remediation. Its `evidence` uses the existing three-round [correction format](../scripts/review_bound.py) with prior verdicts, all findings, correction digest, failing and passing results for the same test, and integration evidence. Independent approvals remain necessary.

## Narrow historical path

Only the two owner-authored candidates pinned in the archive qualify for evaluation. The policy draft cannot authorize itself. An empty archive, an edit, a conflicting record, a revoked result or a missing source blocks this path. Do not reconstruct missing evidence or spend another round.

Use the actual owner records in chronological order. Each technical and supplementary pair identifies its own reviewed head, merge base, matching body digest, author model and effort, round, exact reviewer model, `effort`, `verdict`, `findings` array and `review_id` matching the corresponding archived source digest. Preserve Opus 5.5 High and Astra 6.3 High literally. Astra's supplementary result never supplies an independent approval.

The final owner record has the current binding, round 3, `mode` set to `neon-quota-outage`, `repo`, numeric `pull_number`, `quota_evidence_sha256` and the PR's `evidence_sha256`. Omit `reviewer_model`.

- **Unchanged #25.** The two records must also bind the current description and pinned evidence digest. Opus must have `APPROVE` and Astra `CLEAR`, both with empty findings. Use `kind` of `grouped_review`, `verdict` of `RECORDED` and the numeric owner comment IDs `technical` and `supplementary`.
- **Corrected #24.** Use `kind` of `builder_correction` and `verdict` of `BUILDER_FIXED`. Supply three ordered `rounds` with each `round`, `head_sha`, `base_sha`, `technical` and `supplementary` ID. Preserve all six actual results. Every distinct finding needs exactly one entry in `fixes` with `id`, `finding`, `correction`, regression command in `test`, and concrete, different `before` and `after` observations. Include `reviewed_parent`, `checks` and `check_run_id` (the Actions workflow run ID). The candidate must have the reviewed commit as its sole parent. The reader verifies successful repository CI for that PR and exact corrected SHA.

Each archived fix must include a `proof` object with `before` and `after` records. Both contain the exact `test` command from the fix, full `head` SHA, `result`, integer `exit_code` and `evidence` (a distinct full SHA-256 of the retained test output). Run the same regression on the reviewed parent and the corrected candidate. Record `FAIL` with exit 1 on the parent and `PASS` with exit 0 on the candidate. Prefix the two separate observation strings with those labels and a space. Describe the actual, distinct outcomes. The owner verifies the private logs. The consumer checks the attestation and never executes a supplied command. Missing regression evidence blocks the historical route even with successful CI.

Run the offline author checks with

```sh
python3 scripts/check-review-models.py -v
python3 -B -m unittest discover -s scripts -p 'test_review*.py' -v
```

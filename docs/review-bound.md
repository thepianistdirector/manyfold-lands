# Review receipts for Manyfold Lands

Use a clean, trusted checkout of the current default branch, Python 3.11+ and the GitHub CLI with existing access. A draft changing this policy cannot activate or approve itself. Ordinary CI, saved quest requirements, independent review, Gauntlet and maintainer checks still apply.

## Before an audit

The owner verifies the actual author, model, effort and permitted reviewer pair against the original evidence. A PR description, commit message or candidate model list cannot establish these facts. Preserve the original author even when the registry changes. Keep reports and personal data private.

For example, for a current OpenAI author, set `PR` to the actual number and use the exact identities in order. The first command prepares JSON locally. It sends nothing.

```sh
python3 -I scripts/review_bound.py prepare "$PR" gpt-6.3-astra@high claude-opus-5-5@high gemini-4-neon@high
```

Only the repository owner may submit that envelope to GitHub's `POST /repos/thepianistdirector/manyfold-lands/dispatches` using existing authorization. Keep the envelope and full source evidence privately. The `review-bound-v1` dispatch starts the [consumer](../.github/workflows/review-bound.yml) on the default branch. It uses the owner's numeric GitHub identity, the live PR author, head, target, base tip and computed merge base. It reads no candidate files and runs no candidate code. A preflight receipt sets `review-bound` to pending on that head. A successful workflow run alone never establishes approval.

Wait for the receipt, then run the launch guard before allocating a reviewer.

```sh
python3 -I scripts/review_bound.py preflight "$PR" gpt-6.3-astra@high claude-opus-5-5@high gemini-4-neon@high
```

Stop on a nonzero exit. The guard checks the active workflow, exact trusted files, supported models, owner dispatch, run digest and actual status write. Missing access or a changed binding blocks launch. Check the actual branch state before acting on a delayed result. Never use a fixture or relabel a historical record to unblock a run.

## Recording a result

Use the same `prepare` arguments with `--receipt PATH` to read a private JSON object with exactly `kind` and `evidence`. The owner must verify every digest against the original material before submission. GitHub authenticates the sender. The code checks the attestation and its binding but cannot inspect private report contents. Use full lowercase SHA-256 digests, full Git commit IDs and distinct evidence per record. A public evidence ID prefix is insufficient.

- `REVIEWS` requires `reviews` in the declared order. Each entry contains `model`, `effort`, `verdict`, `head`, `merge_base` and `evidence`. Only two exact `APPROVE` records from different families independent of the author produce success. Supported efforts are `high` and `xhigh`. The legacy `gpt-6.2-astra` identity is preserved only for an actual historical author. Existing task pins still govern.
- `BUILDER_FIXED` records a final correction after three technical rounds. Supply `rounds` in order with each `round`, `head`, `base`, `merge_base`, `findings` list and two reports. Each report keeps its exact model, effort, verdict and evidence digest. The `technical` report is Opus 5.5 High with `CHANGES`, `NEEDS_EVIDENCE` or `APPROVE`. The `supplementary` report is Astra 6.3 High with `FINDINGS`, `CLEAR` or `UNVERIFIED`. Preserve uncertainty. Never fabricate an absent first round.
- Include `correction` with the original `builder` model and effort, all finding IDs in `addresses`, a `change` digest, final `head` and `merge_base`. Supply `before` and `after` with the same `test` ID, respective reviewed and corrected heads, `FAIL` then `PASS` results and distinct evidence. The `integration` record binds a `PASS` result and evidence to the final head and base tip. The correction is terminal for this audit series. The approval gate stays pending.

After submission use `verify` instead of `prepare` with the same arguments and receipt file. Repeat immediately before integration. GitHub commit statuses are attached to a head and can outlive a base change. A stale status, a failed dispatch or an unverified receipt must block integration. A pending correction never supplies either independent approval.

The [offline tests](../scripts/test_review_bound.py) show the exact record shapes. Run them without any dispatch or GitHub writes.

```sh
python3 -B -m unittest discover -s scripts -p 'test_review_bound.py' -v
```

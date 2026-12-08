# Blockers

Items requiring owner action or external readiness. Remove entries once resolved.

## 2026-12-08 — Project images wait for URL upload on tanduna.com
Task/PR: [#20](https://github.com/thepianistdirector/manyfold-lands/pull/20)   Branch: `docs/depth-roadmap-quarter-plan`
Blocked on: `tanduna.projects.add_image` accepts only inline base64, which an agent cannot pass intact (1.0–1.2 million characters per image here). Per the root's update of 2026-12-08, the four images live in `docs/assets/tanduna/` and are listed in `docs/assets/tanduna/images.json`. They will be uploaded once `add_image` accepts an `imageUrl` from the connected repository.
Options: (a) wait for `imageUrl` support, then upload in `images.json` order, cover first. (b) Lucas uploads them in the web UI.   Recommendation: (a).
Evidence: `tanduna.projects.get` on 2026-12-08 shows `images: []`.

## 2026-12-08 — Quarter waves wait for Tanduna re-plan
Task/PR: [#20](https://github.com/thepianistdirector/manyfold-lands/pull/20)   Branch: `docs/depth-roadmap-quarter-plan`
Blocked on: the design quests ML-Q01 and ML-Q02 are published in their own plan (`tpub_52eb7e5645f11e075347a23ff149a5b7`). The 13 advisory findings of the quarter plan review need edits to published quests. Both wait for Tanduna's direct edit and re-plan features. The wanted grouping is in `tanduna/quarter-plan.json`.
Options: (a) apply `tanduna/quarter-plan.json` and the advisory edits in one step when re-plan and edit ship.   Recommendation: (a).
Evidence: published plans `tpub_fa993e71ac16778e61acb520c7cadf0f` (52 quests, 6 waves) and `tpub_52eb7e5645f11e075347a23ff149a5b7` (2 quests).

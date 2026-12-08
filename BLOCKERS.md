# Blockers

Items requiring owner action or external readiness. Remove entries once resolved.

## 2026-12-08 — Project images cannot be uploaded to tanduna.com by an agent
Task/PR: quarter brief, step 5   Branch: `docs/depth-roadmap-quarter-plan`
Blocked on: `tanduna.projects.add_image` takes the image only as an inline base64 string (`{projectSlug, imageBase64, contentType, altText, caption?, cover?}`). The four Codex-generated illustrations in `docs/assets/` are 0.76–0.87 MB as JPEG, which is 1.02–1.16 million base64 characters each. An agent cannot place a string that large in a tool call, and a smaller re-encode would still be tens of thousands of characters that cannot be copied reliably.
Options: (a) Tanduna adds an upload from a file path, a URL (for example the raw GitHub URL of `docs/assets/cover.png`) or an upload ticket. (b) Lucas uploads the four images in the web UI, using the alt texts in `docs/assets/IMAGES.md`, cover first.   Recommendation: (a), so every project can do it without the owner.
Evidence: base64 sizes measured on 2026-12-08: cover 1,018,948, interface-mock 1,041,564, roles 1,146,256, town-future 1,156,300 characters. `tanduna.projects.get` shows `images: []`.

## 2026-12-08 — Cross-family review for the roadmap PR
Task/PR: the `tanduna/roadmap.json` PR   Branch: `docs/depth-roadmap-quarter-plan`
Blocked on: the quarter brief asks the CEO thread to work without subagents, so no GPT-6.2 Astra review was started for this docs-only PR. The repository rules require one before merge.
Options: (a) the root starts one Astra review round on the PR head and merges on APPROVE. (b) Lucas reviews and merges it himself.   Recommendation: (a).
Evidence: the PR is open with CI running on GitHub's `ubuntu-latest` runners.

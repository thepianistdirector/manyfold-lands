# Blockers

Items requiring owner action or external readiness. Remove entries once resolved.

## 2026-12-08 — Manyfold Lands has no project on tanduna.com yet
Task/PR: [Issue #1](https://github.com/thepianistdirector/manyfold-lands/issues/1)   Branch: `main`
Blocked on: The `tanduna.*` MCP tools now work, but no `manyfold-lands` project exists on tanduna.com. `tanduna.projects.search("manyfold")` returns none, and `tanduna.projects.get("manyfold-lands")` returns NOT_FOUND. Creating a public project page is an outward-facing step left to the owner.
Options: (a) Lucas, or the Tanduna root, creates the project. The roadmap story and the 12 quests in `tanduna/quests.json` are then loaded through the MCP tools. (b) Load them by hand in the web UI.   Recommendation: (a). `tanduna/quests.json` is ready to load as is, and its quests already mirror issues #3–#14.
Evidence: tanduna MCP project search and get, 2026-12-08 ~14:40Z.

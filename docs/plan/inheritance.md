# The promise at the ford

One day the bridge is your job. The next day someone else has to live with it. By 2036, a class or a group of strangers should be able to play the consequences of a law passed centuries earlier in game time. Give them the power to try another history while the original community keeps playing.

[Run the local draft](../../README.md#play-the-draft) · [Read the year plan](../../ROADMAP.md) · [Check the published work](quarter-1.md)

## Put the cost in someone else's hands

For the short route start the council rehearsal. For the full route first build six spans. After the scripted opening the shared stores have ten timber and sixteen stone. A pledge names a granary or sawmill. It spends nothing yet.

| Crew | Choice | Who pays |
| --- | --- | --- |
| Founders | Send four timber to the port or the bridge. | The other bank inherits a route with capacity three instead of six. |
| Heirs | Supply both banks. Choose who waits. | Six stone inland and six timber at the coast take three trips in all. The slower bank needs two. |
| Second council | Honour the pledge or fund the missing route with four of the six coastal timber. | Two timber stay loose. Only one project receives the four. |
| Third crew | Take six more stone to the previously slower bank. | Two trips under the pledge, one after the investment. Four stone remain in stores. |

The pledge is a reservation. Its future benefit is still an open design question. Do people give up a faster journey to keep the promise? Do they change their minds after making the trip themselves? Record their reasons before showing a score or advice. No human results are available.

## What the draft can prove

The [stack through #34](https://github.com/thepianistdirector/manyfold-lands/pull/34) uses a shared local server and turn-based handoffs. Scripted Chromium tabs exercised the two-trip ford, an interrupted save, a restart, a later one-trip bridge and an unchanged server file during private replay. These are simulated sessions. The [concepts](../assets/tanduna/IMAGES.md) are art studies. The [first cart screenshot](../assets/first-cart.png) captures the running experiment. Neither establishes a final visual style or playtest result.

The following exercises are proposed follow-ups. They use the published demos as checkpoints and run on the experimental checkout after the frozen install. They have no task IDs, claim rights or effect on the [37 published briefs](quarter-1.md). A production change needs its own reviewed scope. Browser checks require Linux Chromium or the CHROMIUM environment variable.

### Q1 · Explain a failed delivery and recover

**Start** with the wave 1 cart. Put two planks and one rope on it. Try to add four timber. In waves 2 and 3, identify who loses a turn if a second Builder spends the rope or a Courier disappears. In waves 4 and 5, repeat the visible refusal from a second seat with keyboard alone. Wave 6 keeps the observer kit and actual newcomer sessions separate.

**Check** the next useful action in each role. Persist a mixed load, block a save and retry once. Require matching counts in every tab. Separately, try the local adviser's false tax explanation on a private replay. Edit tax to capacity, preview the revised arrivals, apply and undo. A move made by hand must survive. Record a failed explanation even if the counts match.

**Exclude** production identity recovery, bridge repairs, new art and changes to any Q1 acceptance gate. The rehearsal has no timed reclaim or competing builder ownership.

**Verify** with `pnpm --filter @manyfold-lands/rehearsal browser` and the [manual walkthrough](https://github.com/thepianistdirector/manyfold-lands/blob/f83b8402300db8bdd713099786432c296711fc3c/packages/rehearsal/README.md). Report unmet observations separately.

### Q2 · Give two groups the same flood

**Start** after the crossing and a checked save. Reuse the Q1 observation sheet. Prepare matching towns differing only in the four-timber delivery. Present one to each fresh group with the chronicle and adviser closed.

**Check** whether each group identifies the slower bank and explains the extra trip before a hint. Record first action, idle time, missing cues, which order went first and what the council funded. Swap histories in private copies. Reconcile the table above, including every reserved item. Test both charters under each of the three possible delivery orders and both second decisions.

**Exclude** personal identifiers, hidden stocks, simulated people in human counts and automatic council votes. Production flood repair remains a Q2 target.

**Verify** the fixture with `pnpm --filter @manyfold-lands/rehearsal test`. A passing fixture leaves the two-group observation open.

### Q3 · Change the adviser without losing the player's work

**Start** with a valid fork.json from either town. Use the [operation guide](https://github.com/thepianistdirector/manyfold-lands/blob/f83b8402300db8bdd713099786432c296711fc3c/packages/rehearsal/OPERATIONS.md) to move one load manually and compare a local plan with a second client's proposal.

**Check** identical public inputs through callable functions, CLI, local HTTP API and MCP. Require the same eight results and equivalent refusals. Change a trip and submit the old suggestion to proposal.review. Keep the manual change, reject the stale plan and replan disconnected. Only the player can accept an edit to a private copy.

**Exclude** server mutations, credential transfer, automatic provider fallback or assumptions about subscriptions. The built-in AI searches a small space of legal schedules. Any future remote model needs explicit opt-in and its own supported access. The town must remain playable with every adviser off.

**Verify** with `pnpm --filter @manyfold-lands/rehearsal build && pnpm --filter @manyfold-lands/rehearsal test`. Repeat the guide's CLI and HTTP calls and record the external client's version separately.

### Q4 · Hand a playable chapter to a stranger

**Start** from a completed port replay. Keep the pledge, cross the ford once and download the HTML copy. Stop the host. Ask another reader to resume the shipment and try the investment.

**Check** three stone on each bank of the ford, then a completed shipment. Reopen the bridge and carry all six in one trip. Verify zero network requests and identical town bytes. Export just the first flood as Markdown or editable JSON. With an independent contributor, try a new chapter and compare the public balances on a second host. Measure voluntary returns in a later session separately from a load test.

**Exclude** server logs, hidden state, proposal drafts, signing claims, automatic publishing and any dependency on MCP. The sample chapter is fixed. Independent authoring and region transfer are future work.

**Verify** with `pnpm --filter @manyfold-lands/rehearsal portable`. The check loads downloaded HTML content in an offline browser. Separately record any local file restrictions on the recipient's device.

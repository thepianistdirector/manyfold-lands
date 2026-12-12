# First cart · local play rehearsal

One shared cart can feed the Workshop or the bridge. Play in two or three tabs, or switch jobs in one. This small experiment uses the transfer primitive from [#24](https://github.com/thepianistdirector/manyfold-lands/pull/24). It is a draft for testing the [riverside design](../../docs/design/riverside-first-session.md). It has no production hosting, accounts, private inventories or real-time walking.

## Start from the repository root on this branch

Use Node 22 or newer and pnpm 12.15.0.

```sh
pnpm install --frozen-lockfile
pnpm --filter @manyfold-lands/rehearsal start
```

Open <http://127.0.0.1:3000/> in each tab on this computer. Keep the host running. The host listens on 127.0.0.1 by default. PREVIEW_ORIGIN sets the allowed origin only. REHEARSAL_HOST separately controls the listening address. Keep tests on loopback. Only use this with people you trust. Everyone can switch jobs and use the same cart.

1. **Builder** — Fit the starter pieces. The second span lacks two planks and one rope.
2. **Fabricator** — Weave once. You have spent one timber to make two rope.
3. **Courier** — Load two planks and one rope. Try four timber as well. The cart holds six so that last pickup should fail.
4. Stop the server with Ctrl+C while the cart is full enough to block the pickup. Restart with the same command. The tabs reconnect and show the load. Deliver it. Switch back to Builder and finish the second span.
5. Keep supplying stone from West Yard and turning timber into planks or rope. Once all six spans open, let the next crew choose which building should get the remaining timber. The choice is a saved recommendation. No building is built or timber spent.

For another run, stop and use a fresh filename. Try milling twice before weaving. Which trip does this add?

```sh
SHIFT_FILE=second-shift.json pnpm --filter @manyfold-lands/rehearsal start
```

## What this checks

Run from the root. The last command needs Chromium at /usr/bin/chromium or a CHROMIUM path. It starts a temporary server on port 3192, overridable with TEST_PORT. Its save is separate from the playable instance.

```sh
pnpm typecheck
pnpm test
pnpm --filter @manyfold-lands/rehearsal browser
```

Three simulated Chromium tabs use real WebSockets. Compare every tab after each accepted move. Reject stale replay and two bad pickups, restart with a mixed load, finish all six spans, then reload the successor’s choice. The scripted route spends 18 timber making 14 planks and 8 rope. The bridge holds 12 stone, 20 planks and 10 rope. Expect 10 timber and 16 stone left. Script timings include tab setup. They say nothing about human comprehension, idle time or enjoyment.

## Boundaries

This is one trusted local rehearsal. The server serialises moves by revision and replaces a small action log before broadcasting. It refuses stale actions instead of returning the original receipt. A versioned journal records the seed, moves, tick and event counter. An unreadable journal stops startup. The log is local to the package by default. Never run two hosts on the same save.

## Recover the previous move

Stop the host. Keep the original and its .previous file together. If the primary is damaged, use a **new** filename. From the repository root after building, run the following for the default cart save.

```sh
cd packages/rehearsal
node dist/rehearsal/recover.js shift-v1.json recovered.json
SHIFT_FILE=recovered.json pnpm start
```

Check the reported move and the cart on a fresh tab before repeating a delivery. Recovery uses the last pre-move state. It can lose the latest accepted action and refuses to overwrite an existing target. For the council shortcut substitute council-v1.json as the source. Reserve .tmp, .previous and .previous.tmp alongside each filename for the host.

One accepted move advances the turn clock and sequence once. Replay checks the counters and a SHA-256 digest of the journal and reconstructed state. This detects accidental changes. It provides no authentication or guarantee against disk failure. A legacy move array can start as a primary without a backup. The next successful move upgrades it. If that upgrade stops between renames, keep all three files together. The host resumes the checked backup only when the legacy moves match it and the checked .tmp adds exactly one legal move. The staged move stays uncommitted. Verify the cart before retrying. For other mismatches, recover the checked backup to a fresh file. Backups always require a verified journal. Never send host files to the replay importer or adviser.

## Shared jobs

Jobs are stations that anyone can use. Closing the tab leaves the communal cart in place. There is no identity rejoin or timed reclaim. To keep this finite exercise recoverable, the Workshop stops producing each output once enough exists for all six spans. These are rehearsal choices. The production quests still require their own acceptance evidence.

Dependencies added for this experiment are ws (MIT), @types/ws (MIT) and playwright-core (Apache-2.0). Artwork is drawn on Canvas in this package.

## Who gets the last public works cart?

For a short start, run `pnpm --filter @manyfold-lands/rehearsal council`. It replays the same 54 moves through the simulation, then uses its own council-v1.json for subsequent saves. The full start also reaches this choice. The granary or sawmill recommendation still costs nothing.

A flood is coming. Deliver four timber to reinforce the bridge or build a port. This sets the town’s maintenance priority for the next generation. Close the tab, restart the same command and let a new crew decide who gets supplies first. The inland crew needs six stone and the coastal crew needs six timber. The bridge and port carry six per journey. The ford and footpath carry three. The neglected bank always needs a second trip.

Only the shared cart and public depots supply these orders. Four timber stay in public works and the shipments remain accounted for at their destinations. This is a discrete handoff, with no simulated years or personal identities. Try a different file via SHIFT_FILE to compare the other charter.

## Give the next crew a choice

Once both banks have their six supplies, the second council can use **Keep the original pledge** to set four coastal timber aside for the granary or sawmill. **Fund the missing route** puts the same four timber into reopening the bridge or building the port instead. The coast keeps two loose timber in either case. A pledge reserves stock. It does not simulate a working building.

Restart on the same file. The third crew must move six more stone to the bank that used to have the slower route. Press **Carry the next load**. With both routes funded, one trip finishes the order. Keeping the pledge takes two trips. On the scripted opening the yard now has four stone left. The town sends no later decision into the private replay. Each reader can choose again.

## Replay the other charter

Use the private replay below the town. Select **Try the other charter** after the four-timber delivery, then replay an inland trip. Switch back and try the same trip. A repaired bridge carries six stone in one trip. At the ford it takes two. The port gives the opposite advantage to the coast.

Save a Markdown chronicle, a comparison of both routes or an editable fork.json separately. Read a fork back into another tab, even before a host picks its charter. A bad import leaves the previous replay intact. The browser runs the simulation locally with no write operation on the live game. It receives only the public charter and the rule version for this exercise. The town view above still needs the shared server.

A fork is a scenario, not a signed account of an event. Anyone can edit the recorded charter. It has a fixed six-unit order per bank, no inventory references, no actor fields and no import into the shared world. The route rules come from the same simulation module as the live handoff.

## Pass on a half-finished trip

Finish both orders in the private replay under the port charter. Choose **Replay the pledge**, then **Move stone in my replay**. Three stone cross the ford. Download a playable HTML copy and hand it to another crew. They can finish the last trip or start the order again with **Replay the investment**. The reopened bridge carries all six in one trip. Under a repaired first charter the same choice changes a footpath to a port.

Only the HTML copy keeps this local decision and trip count. JSON and Markdown still cover the first flood. Changing an earlier trip clears the later decision. The public exercise always starts the third order with six available stone and never reads reserves or the name of a town pledge.

## Challenge a local recommendation

In a private replay, select the crew that should finish first. **Plan locally** searches every legal order for the remaining trips, minimising the wait for that crew and then the combined wait. This is deterministic planning over the public rules. It uses no language model, network inference, subscriptions or credentials.

Try **Test a mistaken tax claim**. The adviser refuses the supplied explanation and cites the actual route limit. Expand the editor, replace "tax" with "capacity" and check again. Inspect the new trip order and its effect on both banks. Applying it changes only your replay. Undo restores the trips you made by hand. Move once after generating a plan and try the old proposal again. A stale base is rejected. Replan to keep your latest move.

You can paste another agent’s plan for review. Only the five versioned fields shown by the editor are accepted. The reviewer recomputes each trip and rejects unsupported explanations, incomplete orders and plans that delay your chosen crew. Six supplies per destination and the two charters are fixed assumptions.

For a disconnected command, a callable module, a local HTTP API or a read-only MCP session, see [River operations](OPERATIONS.md).

## Pass a playable copy to the next crew

Choose **Playable copy · HTML** in your private replay. The resulting single file includes the local rules, adviser and the selected fork. It leaves out the shared server, player data and proposal editor contents. The recipient can try either charter, undo advice and download a new copy without an account or MCP. The export is editable and unsigned. Only open interactive files from a trusted source. Use the JSON option for data-only exchanges.

Run `pnpm --filter @manyfold-lands/rehearsal portable` from the root. It starts a disposable host on port 3193, downloads the file, stops the host and loads the exact HTML bytes into an offline Chromium context. It checks the imported trip, both charter controls, adviser recovery, phone width and network silence. This does not test OS file associations or local file policies. The bundle step uses esbuild (MIT).

# Carry a public river history between clients

Pick the port in the council rehearsal. Start a replay with a repaired bridge and download just fork.json. Transfer that file by a method you control. It contains a rule version, two charter choices and a list of directions. It makes no claim about authorship. Never pass a server save, credentials, personal notes or player state.

## Without a host or MCP

Use Node 22+ and pnpm 12.15.0 at the repository root. After the frozen install and build these commands run disconnected.

```sh
pnpm install --frozen-lockfile
pnpm --filter @manyfold-lands/rehearsal build
tool=packages/rehearsal/dist/rehearsal/tools.js
node "$tool" --list
printf '%s\n' '{"archive":{"schema":"crossing/1","recorded":"port"}}' | node "$tool" outcomes.compare
printf '%s\n' '{"fork":{"archive":{"schema":"crossing/1","recorded":"port"},"scenario":"repair","moves":[]},"priority":"coast"}' | node "$tool" routes.plan
```

Expect two inland trips by ford against one over the bridge. Prioritising the coast on the repaired branch suggests coast, coast, inland. Paste that proposal into the browser editor on the matching empty replay, select the coastal crew and check the edit. Make a trip yourself before checking again. A stale proposal must fail. Replan against the new file and accept only after checking the difference.

To use an actual fork file, run this from the root with the file in your current directory. It prints a proposed plan, never overwriting the file.

```sh
node --input-type=module <<'JS'
import { readFileSync } from "node:fs";
import { invoke } from "./packages/rehearsal/dist/rehearsal/operations.js";
const fork = JSON.parse(readFileSync("fork.json", "utf8"));
console.log(JSON.stringify(invoke("routes.plan", { fork, priority: "coast" })));
JS
```

## One vocabulary

| Operation | JSON arguments | Result |
| --- | --- | --- |
| archive.inspect | archive | Validated public pair |
| history.fork | archive, scenario | Empty replay for port or repair |
| history.step | fork, to | New replay with one inland or coast trip |
| outcomes.compare | archive | Trip counts for both charters |
| routes.plan | fork, priority | Proposed schedule and its base |
| proposal.review | fork, proposal | Before, after, arrival order and reason, or an error |
| council.replay | fork, decision, trips | Allocation, route and third shipment balance |
| archive.export | fork, selection | Selected strings for chronicle, routes or fork |

Use an array of names for selection. The public archive schema is crossing/1. The proposal has version 1. The operation catalog supplies JSON input schemas. Unknown fields are refused. The library, command and transports use the same simulation code as the browser. There is no server save operation here.

To test the next generation, supply all three trips in a completed fork. Choose reserve for the pledge or extend for the missing route. Start with zero trips and increment by one. The operation derives the entire balance from public rules. It refuses an extra trip.

```sh
printf '%s\n' '{"fork":{"archive":{"schema":"crossing/1","recorded":"port"},"scenario":"port","moves":["inland","coast","inland"]},"decision":"reserve","trips":1}' | node "$tool" council.replay
```

Expect three stone on the far bank, three left and two loose timber. Try extend at the same trip count to move all six stone.

## HTTP and MCP

On the local rehearsal host, GET /api/river returns the catalog. POST a JSON argument object, up to 64 KiB, to /api/river followed by the operation name. The API takes only supplied scenarios. It never looks up the live charter. Keep the host local.

```sh
curl -fsS http://127.0.0.1:3000/api/river/outcomes.compare \
  -H 'Content-Type: application/json' \
  -d '{"archive":{"schema":"crossing/1","recorded":"port"}}'
```

For a compatible MCP client, the executable is node. Its arguments are the absolute path to the compiled tools.js and --mcp. Use stdio, one JSON-RPC message per line. The server supports initialize, ping, tools/list and tools/call with MCP versions 2024-11-05 through 2025-11-25 as listed in rpc.ts. Each call is independent. Successful tool text is JSON. Tool errors are marked isError. Only send a fork you intend that client to read.

A client such as Codex or Claude Code can propose a plan using its own permitted local sign-in. Client compatibility needs a separate check for each product. This server needs no provider account, reads no auth files and cannot commit moves. No inference service, consumer token transfer, automatic fallback or implied API entitlement is involved. External inference would require explicit consent and a separately supported provider path.

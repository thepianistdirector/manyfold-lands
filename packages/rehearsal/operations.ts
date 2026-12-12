// All transports pass caller-supplied public data. No world handle or filesystem.
import { branch, compare, exact, inspect, pack, replayCouncil, trip } from "../sim/src/archive.js";
import { advise, review } from "../sim/src/counsel.js";

type Props = Record<string, object>;
const object = (properties: Props) => ({
  type: "object", properties, additionalProperties: false, required: Object.keys(properties)
});
const choice = (...values: string[]) => ({ type: "string", enum: values });
const scenario = choice("repair","port");
const to = choice("inland","coast");
const archive = object({ schema: choice("crossing/1"), recorded: scenario });
const moves = { type: "array", maxItems: 3, items: to };
const fork = object({ archive, scenario, moves });
const proposal = object({ version: { type: "integer", const: 1 }, base: fork,
  priority: to, cause: choice("capacity","tax"), steps: moves });
const selection = { type: "array", minItems: 1, maxItems: 3, items: choice("chronicle","routes","fork") };

type Input = Record<string, unknown>;
function op(name: string, description: string, fields: Props, run: (args: Input) => object) {
  return { name, description, inputSchema: object(fields), run };
}
const catalog = [
  op("archive.inspect", "Validate a public crossing record. Accepts no player state.", { archive },
    a => inspect(a.archive)),
  op("history.fork", "Start a detached scenario with two six-item orders.", { archive, scenario },
    a => branch(a.archive, a.scenario)),
  op("history.step", "Return a copy with one more trip. Neither the fork nor a town is mutated.", { fork, to },
    a => trip(a.fork, a.to)),
  op("outcomes.compare", "Compare trip counts for both banks under both charters.", { archive },
    a => compare(a.archive)),
  op("routes.plan", "Suggest a schedule for the remaining orders with one crew first.", { fork, priority: to },
    a => advise(a.fork, a.priority)),
  op("proposal.review", "Check a plan against the supplied fork. Return a preview, never apply it.", { fork, proposal },
    a => review(a.fork, a.proposal)),
  op("council.replay", "Continue a completed fork with a pledge or route investment and a six-stone order.",
    { fork, decision:choice("reserve","extend"), trips:{ type:"integer", minimum:0, maximum:2 } },
    a => replayCouncil(a.fork,a.decision,a.trips)),
  op("archive.export", "Return selected file contents as strings. Writes no files.", { fork, selection },
    a => pack(a.fork, a.selection))
];

// The schema is shared by discovery and validation, including nested arrays.
function freezeSchema<T extends object>(value: T): T {
  for (const child of Object.values(value)) {
    if (child && typeof child === "object" && !Object.isFrozen(child)) freezeSchema(child);
  }
  return Object.freeze(value);
}

export const operations = freezeSchema(catalog.map(({name,description,inputSchema}) => ({
  name, description, inputSchema,
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
})));

export function invoke(name: string, args: unknown): object {
  const item = catalog.find(entry => entry.name === name);
  if (!item) throw new Error("Unknown river operation.");
  exact(args, item.inputSchema.required);
  return item.run(args);
}

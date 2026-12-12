import { route, successionRoute, type Charter, type Crossing, type Destination } from "./crossing.js";

export interface Archive {
  readonly schema: "crossing/1";
  readonly recorded: Charter;
}
export interface Fork {
  readonly archive: Archive;
  readonly scenario: Charter;
  readonly moves: readonly Destination[];
}

// Reject additions instead of carrying them into another tool's output.
// Always reconstruct objects at this boundary, even for in-process callers.
export function exact(value: unknown, fields: string[]): asserts value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)
      || Object.keys(value).length !== fields.length || !fields.every(k => Object.hasOwn(value, k))) {
    throw new Error("Unexpected fields. Choose a public crossing file.");
  }
}

function charter(value: unknown): Charter {
  if (value === "port" || value === "repair") return value;
  throw new Error("Choose port or repair.");
}

export function publicRecord(crossing: Crossing): Archive {
  return { schema: "crossing/1", recorded: charter(crossing.charter) };
}

export function inspect(input: unknown): Archive {
  exact(input, ["schema", "recorded"]);
  const schema = input.schema;
  if (schema !== "crossing/1") throw new Error("Unsupported crossing rules.");
  return { schema, recorded: charter(input.recorded) };
}

export function branch(input: unknown, choice: unknown): Fork {
  return { archive: inspect(input), scenario: charter(choice), moves: [] };
}

export function destination(value: unknown): Destination {
  if (value === "inland" || value === "coast") return value;
  throw new Error("Choose inland or coast.");
}

export function journey(choice: Charter, to: Destination) {
  const path = route(choice, to);
  return { ...path, trips: Math.ceil(6 / path.capacity) };
}

export function compare(input: unknown) {
  const { recorded } = inspect(input);
  const alternate = recorded === "port" ? "repair" : "port";
  const diff = (to: Destination) => ({
    recorded: journey(recorded, to).trips,
    alternate: journey(alternate, to).trips
  });
  return { recorded, alternate, inland: diff("inland"), coast: diff("coast") };
}

function append(fork: Fork, to: Destination): Fork {
  const trips = fork.moves.filter(m => m === to).length;
  if (trips >= journey(fork.scenario, to).trips) throw new Error("That delivery is complete.");
  return { ...fork, moves: [...fork.moves, to] };
}

export function readFork(input: unknown): Fork {
  exact(input, ["archive", "scenario", "moves"]);
  if (!Array.isArray(input.moves) || input.moves.length > 3) throw new Error("Invalid trip list.");
  let fork = branch(input.archive, input.scenario);
  for (const move of input.moves) fork = append(fork, destination(move));
  return fork;
}

export function trip(input: unknown, to: unknown) {
  return append(readFork(input), destination(to));
}

export function progress(input: unknown, to: Destination) {
  const { moves, scenario } = readFork(input);
  const { capacity, material, name } = journey(scenario, to);
  const trips = moves.filter(m => m === to).length;
  const delivered = Math.min(6, capacity * trips);
  return { name, material, delivered, left: 6 - delivered, trips };
}

export function pack(input: unknown, selection: unknown): Record<string, string> {
  const fork = readFork(input);
  const delta = compare(fork.archive);
  if (!Array.isArray(selection) || selection.length < 1 || selection.length > 3) {
    throw new Error("Select one or more files.");
  }
  const files: Record<string, string> = {};
  const json = (value: unknown) => JSON.stringify(value, null, 2) + "\n";
  for (const file of selection) {
    switch (file) {
      case "chronicle":
        files["chronicle.md"] = [
          "# The flood at Riverside", "",
          "Recorded charter — " + delta.recorded + ". Four timber funded one public project.",
          "Local replay — " + fork.scenario + ". The shared charter remains unchanged.", "",
          ...(["inland", "coast"] as const).map(to => {
            const p = progress(fork, to);
            return "- " + to + " via " + p.name + " — " + p.delivered + " of 6 " + p.material +
              " delivered in " + p.trips + (p.trips === 1 ? " trip." : " trips.");
          }), ""
        ].join("\n");
        break;
      case "fork": files["fork.json"] = json(fork); break;
      case "routes": files["routes.json"] = json(delta); break;
      default: throw new Error("Unsupported export.");
    }
  }
  return files;
}

// Derive the entire later shipment from a completed public fork and two human choices.
// The six stone here are a separate fixed order. No inventory is read from a host.
export function replayCouncil(input: unknown, decision: unknown, trips: unknown) {
  const fork = readFork(input);
  if (progress(fork,"inland").left || progress(fork,"coast").left) throw Error("Supply both banks first.");
  if (decision !== "extend" && decision !== "reserve") throw Error("Choose the pledge or the missing route.");
  const path = successionRoute(fork.scenario, decision);
  const required = Math.ceil(6 / path.capacity);
  if (typeof trips !== "number" || !Number.isInteger(trips) || trips < 0 || trips > required) {
    throw Error("Check the number of trips for that route.");
  }
  const stone = Math.min(6, trips * path.capacity);
  return { decision, trips, route:path.name, stone, remaining:6-stone, allocated:4, loose:2, required };
}

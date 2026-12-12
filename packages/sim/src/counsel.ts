import { destination, exact, progress, readFork, trip, type Fork } from "./archive.js";
import { route, type Destination } from "./crossing.js";

const banks = ["inland", "coast"] as const;

function simulate(base: Fork, steps: Destination[]) {
  const arrival = { inland: 0, coast: 0 };
  let after = base;
  for (const [i, to] of steps.entries()) {
    after = trip(after, to);
    if (!progress(after, to).left) arrival[to] = i + 1;
  }
  if (banks.some(to => progress(after, to).left)) throw new Error("An order is unfinished.");
  return { after, arrival };
}

// Exhaustive planning over the small public state. Minimise the priority
// order's arrival first, then total waiting time. Never rewind human moves.
export function advise(input: unknown, goal: unknown) {
  const base = readFork(input);
  const priority = destination(goal);
  if (banks.every(to => !progress(base, to).left)) throw new Error("Both orders are complete.");
  const plans: Destination[][] = [];
  function search(at: Fork, steps: Destination[]) {
    const choices = banks.filter(to => progress(at, to).left);
    if (!choices.length) plans.push(steps);
    for (const to of choices) search(trip(at, to), [...steps, to]);
  }
  search(base, []);
  const ranked = plans.map(steps => ({ steps, ...simulate(base, steps) }));
  ranked.sort(({arrival:a}, {arrival:b}) => a[priority] - b[priority] ||
    a.inland + a.coast - b.inland - b.coast);
  return { version: 1, base, priority, cause: "capacity", steps: ranked[0]!.steps };
}

export function review(input: unknown, proposal: unknown) {
  const before = readFork(input);
  exact(proposal, ["version", "base", "priority", "cause", "steps"]);
  if (proposal.version !== 1) throw new Error("Unsupported plan version.");
  if (JSON.stringify(before) !== JSON.stringify(readFork(proposal.base))) {
    throw new Error("This plan is stale. Replan from the current trips.");
  }
  const priority = destination(proposal.priority);
  const explanation = banks.filter(to => progress(before, to).left > 0).map(to => {
    const { name, capacity } = route(before.scenario, to);
    return "The " + name + " carries " + capacity + " per trip.";
  }).join(" ");
  if (proposal.cause !== "capacity") throw new Error("No tax exists in this scenario. " + explanation);
  if (!Array.isArray(proposal.steps) || proposal.steps.length > 3) throw new Error("Invalid plan length.");
  const steps = Array.from(proposal.steps, destination);
  const result = simulate(before, steps);
  const best = simulate(before, advise(before, priority).steps);
  if (result.arrival[priority] !== best.arrival[priority]) {
    throw new Error("This delays your priority order. Change your priority or replan.");
  }
  return { before, ...result, priority, explanation };
}

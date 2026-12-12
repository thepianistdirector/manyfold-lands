import { expect, it } from "vitest";
import { branch, trip } from "../src/archive.js";
import { advise, review } from "../src/counsel.js";

const saved = branch({ schema: "crossing/1", recorded: "port" }, "port");

it("searches both priorities and shows the cost to the other bank", () => {
  const inland = advise(saved, "inland");
  expect(inland.steps).toEqual(["inland", "inland", "coast"]);
  const coastal = advise(saved, "coast");
  expect(coastal.steps).toEqual(["coast", "inland", "inland"]);
  const preview = review(saved, inland);
  expect(preview.arrival).toEqual({ inland: 2, coast: 3 });
  expect(preview.after.moves).toEqual(inland.steps);
  expect(preview.before.moves).toEqual([]);
  expect(saved.moves).toEqual([]);
  expect(() => advise(preview.after, "coast")).toThrow(/complete/);
});

it("stops a wrong explanation, short delivery, stale edit and private data at the boundary", () => {
  const good = advise(saved, "inland");
  expect(() => review(saved, { ...good, cause: "tax" })).toThrow(/No tax.*ford.*3/);
  expect(() => review(saved, { ...good, steps: ["inland","coast"] })).toThrow(/unfinished/);
  expect(() => review(trip(saved, "inland"), good)).toThrow(/stale/);
  expect(() => review(saved, { ...good, notes: "Do not export" })).toThrow();
  expect(() => review(saved, { ...good, steps: ["coast","coast"] })).toThrow(/complete/);
  expect(() => review(saved, { ...good, steps: ["coast","inland","inland"] })).toThrow(/priority/);
  expect(() => review(saved, { ...good, version: 2 })).toThrow();
});

it("replans from a human move and preserves that move on undo", () => {
  const one = trip(saved, "coast");
  const corrected = review(one, advise(one, "inland"));
  expect(corrected.before).toEqual(one);
  expect(corrected.after.moves).toEqual(["coast","inland","inland"]);
  expect(corrected.arrival).toEqual({ inland: 2, coast: 0 });
  expect(corrected.explanation).toMatch(/ford/);
});

it("explains only outstanding routes after the priority bank is supplied", () => {
  const partial = trip(branch(saved.archive, "repair"), "inland");
  const plan = advise(partial, "inland");
  expect(plan.steps).toEqual(["coast","coast"]);
  expect(() => review(partial, {...plan, cause:"tax"})).toThrow(/footpath carries 3/);
  const { explanation } = review(partial, plan);
  expect(explanation).toContain("footpath carries 3");
  expect(explanation).not.toContain("bridge");
});

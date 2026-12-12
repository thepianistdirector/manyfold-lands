import { restore } from "./river.js";

// Replay real actions for a short start. A saved shift always takes precedence.
export function council() {
  const log = ["fit", "weave", "planks", "rope", "unload", "fit"];
  const repeat = (n: number, ...batch: string[]) => {
    for (let i = 0; i < n; i++) log.push(...batch);
  };
  repeat(4, "timber", "unload");
  repeat(7, "mill");
  repeat(3, "weave");
  repeat(2, "stone", "unload");
  repeat(7, "planks", "rope", "unload");
  repeat(4, "fit");
  return restore(JSON.stringify([...log, "granary"]));
}

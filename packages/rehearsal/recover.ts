import { recover } from "./journal.js";

const [, , source, target] = process.argv;
if (!source || !target || process.argv.length !== 4) {
  throw Error("Supply the stopped host's save path and a new output filename.");
}
console.log("Recovered through move " + recover(source, target) + ". Check the cart before continuing.");

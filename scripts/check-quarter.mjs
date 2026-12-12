import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(path, "utf8");
const { waves } = JSON.parse(read("tanduna/quarter-plan.json"));
const roadmap = JSON.parse(read("tanduna/roadmap.json"));
const guide = read("docs/plan/quarter-1.md");
const quests = waves.flatMap(w => w.quests);
const ids = new Map(quests.map(q => [q.questId, q]));
assert.deepEqual(waves.map(w => w.quests.length), [5, 4, 6, 7, 8, 7]);
assert.equal(ids.size, 37);
assert.equal(new Set(quests.map(q => q.taskId)).size, 37);
const seen = new Set();
function visit(id, path = []) {
  assert(ids.has(id), `Unknown prerequisite ${id}`);
  assert(!path.includes(id), `Cycle through ${id}`);
  if (seen.has(id)) return;
  for (const dep of ids.get(id).dependsOn) visit(dep, [...path, id]);
  seen.add(id);
}
function checkCards(source) {
  const sections = source.split("\n## ").slice(1);
  assert.equal(sections.length, waves.length);
  for (const [i, wave] of waves.entries()) {
    const section = sections[i];
    assert.equal(section.split("\n")[0], wave.name);
    const cards = section.split("\n### ").slice(1);
    assert.equal(cards.length, wave.quests.length);
    for (const q of wave.quests) {
      const id = q.questId;
      const link = `[${id}](https://tanduna.com/projects/manyfold-lands/quests/${q.taskId})`;
      const matches = cards.filter(card => card.startsWith(link + " "));
      assert.equal(matches.length, 1, id);
      const [card] = matches;
      const deps = q.dependsOn.join(", ") || "none";
      const predecessors = q.replaces.join(", ") || "no previous quest";
      const metadata = `Requires ${deps}. ${q.size} · ${q.lineTarget} lines. Replaces ${predecessors}.`;
      assert.equal(card.split("\n").find(line => line.startsWith("Requires ")), metadata, id);
      for (const field of ["Start", "Check", "Scope", "Exclude", "Verify"]) {
        assert(card.includes(`**${field}**`), id);
      }
    }
  }
}

for (let n = 65; n <= 101; n++) visit(`ML-Q${n}`);
checkCards(guide);
// Mutate only the in-memory example. Each individual mismatch must fail.
for (const [from, to] of [["900 lines", "300 lines"], ["L · 900", "S · 900"],
  ["ML-Q13, ML-Q14", "ML-Q14, ML-Q13"], ["Wave 1 ·", "Wave 2 ·"]]) {
  assert.throws(() => checkCards(guide.replace(from, to)), assert.AssertionError);
}
const replacements = quests.flatMap(q => q.replaces);
assert.deepEqual(replacements.sort(), Array.from({length:64}, (_, i) => i+1)
  .filter(i => (i <= 2 || i >= 13) && i !== 25)
  .map(i => "ML-Q" + String(i).padStart(2, "0")));
assert.equal(roadmap.quarters.length, 4);
for (const q of roadmap.quarters) assert(read("ROADMAP.md").includes(q.theme));
for (const path of ["README.md", "ROADMAP.md"]) {
  assert.match(read(path), /37 quests/);
  assert.doesNotMatch(read(path), /52 quests/);
}
console.log("Six waves, 37 linked briefs, 53 replacements and four quarterly outcomes checked.");

const plan = read("ROADMAP.md");
const handoff = read("docs/plan/inheritance.md");
const intro = read("README.md");
assert(roadmap.horizons.some(h => h.label === "10 years" && /2036/.test(h.summary)));
for (const horizon of roadmap.horizons) assert(plan.includes(horizon.summary), horizon.label);
for (const quarter of roadmap.quarters) {
  for (const goal of quarter.goals) assert(plan.includes(goal), goal);
}
const demos = guide.split("\n## ").slice(1).map(section => {
  const matches = section.split("\n").filter(line => line.startsWith("**Demo** — "));
  assert.equal(matches.length, 1);
  return matches[0].slice("**Demo** — ".length);
});
function checkDemos(source) {
  const rows = source.split("\n").filter(line => line.startsWith("- **Wave "));
  assert.equal(demos.length, waves.length);
  assert.deepEqual(rows, waves.map((wave, i) => {
    const label = wave.name.split(":")[0];
    return `- **${label}** — ${demos[i]}`;
  }));
}
checkDemos(plan);
// Both sentences still exist, but each belongs to the other wave.
const swapped = plan.replace(demos[0], "@first@").replace(demos[1], demos[0]).replace("@first@", demos[1]);
assert.throws(() => checkDemos(swapped), assert.AssertionError);
for (const phrase of ["2036", "council", "fork.json", "MCP", "proposal.review", "human"]) {
  assert(handoff.includes(phrase), phrase);
}
assert.equal(handoff.split("**Exclude**").length-1,4);
assert.equal(handoff.split("**Verify**").length-1,4);
for (const surface of [plan, intro, guide]) assert(surface.includes("inheritance.md"));
assert(intro.includes("pnpm --filter @manyfold-lands/rehearsal council"));
console.log("Six shared demos, handoff exercises and proposed roadmap goals agree.");

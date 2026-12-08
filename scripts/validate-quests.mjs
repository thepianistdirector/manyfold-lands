#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const REQUIRED_FIELDS = [
  "id",
  "title",
  "quarter",
  "milestone",
  "difficulty",
  "objective",
  "acceptance_criteria",
  "scope_paths",
  "test_command",
  "expected_deliverable",
  "depends_on",
  "good_first_issue",
  "tier",
  "github_issue"
];

const VALID_DIFFICULTIES = new Set(["easy", "medium", "hard"]);
const VALID_QUARTERS = new Set(["Q1", "Q2", "Q3", "Q4"]);
const VALID_MILESTONES = new Set(["W1", "W2", "W3", "W4", "W5", "W6"]);
const VALID_TIERS = new Set(["Vouched", "Builder"]);

export function validateQuestCatalog(catalog) {
  const errors = [];
  if (!catalog || typeof catalog !== "object" || Array.isArray(catalog)) {
    return ["Catalog root must be a JSON object"];
  }
  if (typeof catalog.project !== "string" || !catalog.project.trim()) {
    errors.push("Missing non-empty top-level 'project'");
  }
  if (typeof catalog.repo !== "string" || !catalog.repo.startsWith("https://github.com/")) {
    errors.push("Missing valid top-level 'repo' GitHub URL");
  }
  if (!Array.isArray(catalog.quests) || catalog.quests.length < 6 || catalog.quests.length > 12) {
    errors.push(`Expected 6-12 quests, found ${Array.isArray(catalog.quests) ? catalog.quests.length : "non-array"}`);
    return errors;
  }

  const ids = new Set();
  for (const [idx, quest] of catalog.quests.entries()) {
    const prefix = `quests[${idx}] (${quest?.id ?? "unknown"})`;
    if (!quest || typeof quest !== "object" || Array.isArray(quest)) {
      errors.push(`${prefix}: quest must be an object`);
      continue;
    }
    for (const field of REQUIRED_FIELDS) {
      if (!(field in quest)) {
        errors.push(`${prefix}: missing required field '${field}'`);
      }
    }
    if (typeof quest.id !== "string" || !/^ML-Q\d{2}$/.test(quest.id)) {
      errors.push(`${prefix}: id must match ML-QNN`);
    } else if (ids.has(quest.id)) {
      errors.push(`${prefix}: duplicate quest id '${quest.id}'`);
    } else {
      ids.add(quest.id);
    }
    if (typeof quest.title !== "string" || quest.title.trim().length < 5) {
      errors.push(`${prefix}: title must be a non-empty string`);
    }
    if (!VALID_QUARTERS.has(quest.quarter)) {
      errors.push(`${prefix}: invalid quarter '${quest.quarter}'`);
    }
    if (!VALID_MILESTONES.has(quest.milestone)) {
      errors.push(`${prefix}: invalid milestone '${quest.milestone}'`);
    }
    if (!VALID_DIFFICULTIES.has(quest.difficulty)) {
      errors.push(`${prefix}: invalid difficulty '${quest.difficulty}'`);
    }
    if (!VALID_TIERS.has(quest.tier)) {
      errors.push(`${prefix}: invalid tier '${quest.tier}'`);
    }
    if (typeof quest.objective !== "string" || quest.objective.trim().length < 15) {
      errors.push(`${prefix}: objective must be descriptive`);
    }
    if (!Array.isArray(quest.acceptance_criteria) || quest.acceptance_criteria.length < 2) {
      errors.push(`${prefix}: acceptance_criteria must contain at least 2 items`);
    } else if (quest.acceptance_criteria.some((c) => typeof c !== "string" || !c.trim())) {
      errors.push(`${prefix}: acceptance_criteria items must be non-empty strings`);
    }
    if (!Array.isArray(quest.scope_paths) || quest.scope_paths.length < 1) {
      errors.push(`${prefix}: scope_paths must contain at least 1 path`);
    }
    if (typeof quest.test_command !== "string" || !quest.test_command.trim()) {
      errors.push(`${prefix}: test_command must be a non-empty string`);
    }
    if (typeof quest.expected_deliverable !== "string" || !quest.expected_deliverable.trim()) {
      errors.push(`${prefix}: expected_deliverable must be a non-empty string`);
    }
    if (!Array.isArray(quest.depends_on)) {
      errors.push(`${prefix}: depends_on must be an array`);
    }
    if (typeof quest.good_first_issue !== "boolean") {
      errors.push(`${prefix}: good_first_issue must be a boolean`);
    }
    if (
      typeof quest.github_issue !== "string" ||
      !/^https:\/\/github\.com\/thepianistdirector\/manyfold-lands\/issues\/\d+$/.test(quest.github_issue)
    ) {
      errors.push(`${prefix}: github_issue must be a valid manyfold-lands GitHub issue URL`);
    }
  }

  for (const quest of catalog.quests) {
    if (!Array.isArray(quest?.depends_on)) continue;
    for (const dep of quest.depends_on) {
      if (typeof dep !== "string" || (!ids.has(dep) && !/^T\d+$/.test(dep))) {
        errors.push(`quest ${quest.id}: unknown dependency '${dep}'`);
      }
    }
  }

  return errors;
}

function runSelfTest() {
  const validBase = (n) => ({
    id: `ML-Q0${n}`,
    title: `Sample quest number ${n}`,
    quarter: "Q1",
    milestone: "W1",
    difficulty: "easy",
    objective: "Provide a descriptive objective for self-test validation.",
    acceptance_criteria: ["First observable criterion", "Second observable criterion"],
    scope_paths: ["docs/"],
    test_command: "git diff --check",
    expected_deliverable: "Focused PR",
    depends_on: [],
    good_first_issue: true,
    tier: "Vouched",
    github_issue: `https://github.com/thepianistdirector/manyfold-lands/issues/${n}`
  });

  const fixture = {
    project: "manyfold-lands",
    repo: "https://github.com/thepianistdirector/manyfold-lands",
    quests: [
      validBase(1),
      { ...validBase(2), id: "ML-Q01" }, // duplicate id
      { ...validBase(3), objective: undefined }, // missing/invalid field
      { ...validBase(4), depends_on: ["NO-SUCH-DEP"] }, // unknown dependency
      validBase(5),
      validBase(6)
    ]
  };
  delete fixture.quests[2].objective;

  const errs = validateQuestCatalog(fixture);
  const checks = [
    ["duplicate quest id", errs.some((e) => e.includes("duplicate quest id"))],
    ["missing required field", errs.some((e) => e.includes("missing required field 'objective'"))],
    ["unknown dependency", errs.some((e) => e.includes("unknown dependency 'NO-SUCH-DEP'"))]
  ];
  for (const [name, passed] of checks) {
    if (!passed) {
      console.error(`Self-test failed: expected diagnostic for ${name}; got:\n${errs.join("\n")}`);
      process.exit(1);
    }
  }
  console.log(`Self-test passed (${errs.length} diagnostics verified across per-quest rules).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    runSelfTest();
    process.exit(0);
  }
  const target = path.resolve(args[0] ?? "tanduna/quests.json");
  if (!fs.existsSync(target)) {
    console.error(`Quest catalog not found: ${target}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(target, "utf8"));
  const errors = validateQuestCatalog(data);
  if (errors.length > 0) {
    console.error("Quest catalog validation failed:");
    for (const err of errors) console.error(` - ${err}`);
    process.exit(1);
  }
  console.log(`Validated ${data.quests.length} quests in ${path.relative(process.cwd(), target)}.`);
}

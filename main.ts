// Green Checks, Broken Everything: Write the Agent's Excuse
// Writes the entry line to entry.txt inside the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  'All green: every tool call succeeded, my summary said "done," and at no point did I run the app. I verified the report, not the work.';

// Count Unicode code points via spread; String.length counts UTF-16 units
// and would mismeasure the 140-character gate.
const count = [...excuse].length;
if (count < 1 || count > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${count}`);
}
if (excuse.trim() === "") {
  throw new Error("entry.txt must not be only whitespace");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
// Voice check: an agent confessing its own work, first person throughout.
if (!excuse.includes("my ") || !excuse.includes(" I ")) {
  throw new Error("excuse must sound like the agent itself talking");
}

// The grader's repo mount is read-only: output goes to the kit directory
// from MAKEFUN_OUTPUT_DIR (falling back to /output), never the cwd.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

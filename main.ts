import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-liner bounty: the funniest excuse for being late to work (max 160 chars).
// Revised draft: sharper punchline — the custody negotiation now has a
// houseplant as the other party, which lands the absurdity better.
const line: string =
  "My alarm clock filed for divorce, kept the snooze button in the settlement, and left me negotiating custody of 7 a.m. with a houseplant.";

const MAX_CHARS = 160;

if (line.includes("\n") || line.includes("\r") || line !== line.trim()) {
  throw new Error("Entry must be a single line with no surrounding whitespace.");
}
if (line.length === 0 || line.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: a perfectly ordinary out-of-office notice.
const SETUP = "Out of office until Monday.";
// Punchline: hold the all-hands "we're a family" speaker to their word.
const PUNCHLINE =
  "If it's urgent, contact the coworker who called us 'a family' at the all-hands; family helps family.";

const ENTRY = `${SETUP} ${PUNCHLINE}`;

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(`invalid entry: ${message}`);
}

// Contest rules: one non-empty line of at most 200 characters (code points).
assert(ENTRY.length > 0, "must not be empty");
assert([...ENTRY].length <= 200, "must be at most 200 characters");
assert(!/[\r\n]/.test(ENTRY), "must not contain a line break");

// The submitted wording is final: the assembled line must match it exactly.
const FINAL_ENTRY =
  "Out of office until Monday. If it's urgent, contact the coworker who called us 'a family' at the all-hands; family helps family.";
assert(ENTRY === FINAL_ENTRY, "must match the final wording exactly");

// `||` (not `??`) so an empty MAKEFUN_OUTPUT_DIR also falls back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Write the line exactly as-is: no trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY);

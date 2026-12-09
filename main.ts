// The One-Sentence Debugging Rule — make.fun entry.
//
// Writes one debugging rule (a single sentence, under 200 characters)
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. Deterministic: no randomness,
// no network, no input files; the same run always writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a command exits 0 but nothing changed, don't trust it: open the output file, count its rows — a 10-second receipt saves a 2-hour hunt.";

// The kit gate admits only UTF-8 text of 1 to 200 characters, not only
// whitespace. Refuse to write anything that would fail it, instead of
// silently producing an invalid entry.
const ruleLength = [...RULE].length;
if (ruleLength < 1 || ruleLength > 200 || RULE.trim().length === 0) {
  throw new Error(`rule must be 1-200 characters, got ${ruleLength}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RULE, "utf8");

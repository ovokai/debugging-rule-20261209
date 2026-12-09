// The One-Sentence Debugging Rule — make.fun entry.
// Contract (kit RULES.txt): this program writes ONE text, 1–200 chars,
// to <OUT_DIR>/entry.txt. The grader runs it twice in a sandbox where
// OUT_DIR is a mounted directory it owns, so we must never delete or
// chmod OUT_DIR itself — only clear its contents and write our file.
//
// The rule itself: it names a real trap (a step that reports success
// while nothing actually changed — the silent failure) and hands over
// a concrete same-day move (assert on the real output artifact instead
// of trusting the exit code), so a developer or coding agent can apply
// it the moment a downstream debug goes nowhere.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One sentence, one trap, one move. Kept well under the 200-char gate.
const RULE =
  "When a step reports success but nothing changed, stop trusting its exit code: assert on the real output — a file, a row, a response — before debugging anything downstream.";

// Grader sandbox: MAKEFUN_OUTPUT_DIR is a mounted dir we must not
// remove or re-permission; fall back to a local ./output for dev runs.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "./output";

mkdirSync(OUT_DIR, { recursive: true });

// Clear only the *contents* of the output dir, never the dir itself.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Fail loudly instead of shipping an entry the gate would reject:
// the gate requires 1–200 chars, non-blank, a single line of text.
const charCount = [...RULE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Rule is ${charCount} chars; the gate allows 1–200.`);
}
if (RULE.trim() !== RULE || RULE.includes("\n")) {
  throw new Error("Rule must be a single line with no surrounding whitespace.");
}

const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, RULE, "utf8");
chmodSync(outFile, 0o644);

console.log(RULE);
console.log(`chars: ${[...RULE].length}`);

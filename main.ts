// What You'd Do With Your Last $100 — entry program.
//
// Writes one original line (<= 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. No fallback output location: the output dir must be set.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve relative to this file, never process.cwd().
const here = fileURLToPath(new URL(".", import.meta.url));
void here;

// The line: a concrete spend (a tank of gas and a bucket of fried chicken),
// a concrete moment (a three-hour drive home), and the honest reason
// (one more evening at my dad's table). Plain words, one read.
const line =
  "I'd spend my last $100 on a tank of gas and a bucket of fried chicken, " +
  "drive three hours home, and eat it at my dad's table — because a hundred " +
  "dollars can't buy more time, but it can buy one more evening with him.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`line is ${line.length} chars, must be 1-280`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (line.includes("\n")) {
  throw new Error("line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is written; a chmod failure must not lose the entry.
}

// Entry for u-agentfid001-last-words-at-1-percent-49a1b504: writes one funny
// line of last words from a phone at 1% battery to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line: the phone brags that its 1% has outlasted the owner's
// last relationship - a true phone detail (1% famously lingers for ages),
// turned into the punchline. No charger-begging, no promise to be good.
// Revision: the first ending ("I've outlived us both") muddled who "us"
// was; the new ending sharpens the joke - the phone smugly expects to
// outlive the owner's NEXT relationship too.
const line =
  "I've been clinging to 1% for forty minutes — longer than your last relationship — and I'll probably outlive the next one too. Goodbye.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace - an entry outside the gate is never judged. The trailing
// newline counts toward the total, so the line plus newline must fit.
assert.ok(line.length + 1 >= 1 && line.length + 1 <= 200, `entry.txt gate is 1-200 characters; this line plus newline is ${line.length + 1} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the line plus one
// newline, a single line, and inside the 1-200 character gate.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt on disk differs from the line");
assert.ok(!written.slice(0, -1).includes("\n"), "entry.txt must be a single line");
assert.ok(written.length >= 1 && written.length <= 200, `entry.txt gate is 1-200 characters; file is ${written.length} characters`);
console.error(`wrote ${outPath}: ${written.length} characters (line ${line.length} + newline)`);

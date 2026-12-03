// late-again-01: writes one funny late-arrival one-liner to /output/entry.txt.
// Runtime: Node 22.18+ (the grader runs Node 22). Plain TypeScript,
// no dependencies, fully deterministic — the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one specific scene, one odd time, one named goose,
// and a twist in the final clause.
const LINE =
  "Sorry I'm late — Gerald the goose stole my left shoe at 7:13, and I bought it back with half a sandwich and my last shred of dignity.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 65 to 195 characters, a single line, not only white space.
const MIN_CHARS = 65;
const MAX_CHARS = 195;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
// A one-liner should read as one breath, not a paragraph: cap the words too.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 10 || WORDS > 40) {
  throw new Error(`entry line must be 10-40 words, got ${WORDS}`);
}
// The gate counts characters of the file; the file holds exactly LINE,
// no trailing newline, so the file length equals LINE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");

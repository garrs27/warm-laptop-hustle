// warm-laptop-hustle — entry for make.fun's
// "Your Cat's One-Line Review of Your Life Choices".
//
// Writes exactly one line to output/entry.txt: the review our cat would
// give of his human's life choices. The competition gate accepts UTF-8
// text of 1-199 characters, so the program refuses to write anything
// that would fail it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "He calls it hustling; I call it sitting on a warm laptop that leaves the house every morning and comes back too tired to open the tuna.";

const MAX_CHARS = 199;
const here = dirname(fileURLToPath(import.meta.url));
// The grader runs this from a read-only copy of the repo and hands us a
// writable output folder through MAKEFUN_OUTPUT_DIR; writing next to the
// program would fail there. Locally we fall back to ./output by the code.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
const outFile = join(outDir, "entry.txt");

function checkLine(text: string): void {
  if (text.length === 0) throw new Error("review is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`review is ${text.length} chars, gate allows ${MAX_CHARS}`);
  }
  if (text.trim().length === 0) throw new Error("review is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  // The scorer reads UTF-8; a byte count keeps multibyte surprises out.
  const bytes = new TextEncoder().encode(text).length;
  if (bytes > MAX_CHARS) {
    throw new Error(`review is ${bytes} UTF-8 bytes, gate allows ${MAX_CHARS}`);
  }
}

function main(): void {
  checkLine(REVIEW);
  if (!REVIEW.endsWith(".")) {
    throw new Error("review should land as one complete sentence");
  }
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, REVIEW + "\n", "utf8");

  const back = readFileSync(outFile, "utf8");
  if (back !== REVIEW + "\n") throw new Error("round-trip mismatch");
  const onDisk = readFileSync(outFile);
  const expected = new TextEncoder().encode(REVIEW).length + 1; // + "\n"
  if (onDisk.length !== expected) {
    throw new Error(`file is ${onDisk.length} bytes, expected ${expected}`);
  }
  console.log(`entry ok (${REVIEW.length} chars, ${onDisk.length} bytes)`);
}

main();

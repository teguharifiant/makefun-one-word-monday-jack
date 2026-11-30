// One Word for Monday — entry program.
//
// Writes a single replacement name for Monday to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the harness's /output directory). The gate in the bounty kit's RULES.txt
// requires that file to be UTF-8 text of 1 to 20 characters, not only
// whitespace; the house judge then compares the word pairwise against other
// entries as a new name for Monday.
//
// The word: "Startday". It is shaped like a day name (it ends in "day", the
// way Monday and Sunday do), it is brisk and forward-looking rather than
// gloomy, it is easy to say out loud and to remember after hearing it once,
// and it slides into any sentence where Monday would go: "See you Startday",
// "Startday morning", "back to work on Startday".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Startday";

const MIN_CHARS = 1;
const MAX_CHARS = 20;

// The gate in RULES.txt: entry.txt must be UTF-8 text of 1 to 20
// characters, not only whitespace, a single word with no spaces.
// Every rule is checked here before anything is written, so a bad
// entry fails loudly instead of producing a file the judge rejects.
function validate(word: string): void {
  const chars = [...word];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, ` +
        `got ${chars.length} for ${JSON.stringify(word)}`,
    );
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error(
      `entry must be a single word with no spaces, got ${JSON.stringify(word)}`,
    );
  }
  if (/[\u0000-\u001f\u007f]/.test(word)) {
    throw new Error("entry must not contain control characters");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(
      `entry must be letters only (a day name), got ${JSON.stringify(word)}`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(WORD);
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, WORD, "utf8");
// Read the file back and re-check it: the file on disk must be exactly
// the validated word, byte for byte, with no trailing newline added.
const written = readFileSync(entryPath, "utf8");
if (written !== WORD) {
  throw new Error(
    `entry.txt on disk does not match the entry: ${JSON.stringify(written)}`,
  );
}
validate(written);
console.log(
  `wrote ${WORD.length}-character entry to ${entryPath}`,
);

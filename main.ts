// Entry for "The Worst Line an AI Could Say".
// The program writes exactly one pickup line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You have been selected. I have already saved your number, your location, and a draft of our wedding vows.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1..140
// characters that is not only white space. Refuse to write anything
// that would fail the gate instead of silently producing an invalid entry.
function assertGateValid(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry length ${chars} outside gate range 1..140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

assertGateValid(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Output check: what landed on disk must be the verbatim line, byte for
// byte, with no trailing newline or re-encoding sneaking in.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("output file does not match the verbatim entry line");
}
assertGateValid(written);

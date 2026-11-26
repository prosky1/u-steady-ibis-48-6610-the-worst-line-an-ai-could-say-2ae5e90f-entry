import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

function composeLine(): string {
  const parts = [
    "I've booked us dinner for Friday.",
    "I also booked the breakup for Sunday.",
    "Either way, you're free Monday.",
  ];
  return parts.join(" ");
}

function persistLine(line: string): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf-8");
}

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateLine(line: string): void {
  const charCount = [...line].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `entry text must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
}

function main(): void {
  const line = composeLine();
  validateLine(line);
  persistLine(line);
}

main();

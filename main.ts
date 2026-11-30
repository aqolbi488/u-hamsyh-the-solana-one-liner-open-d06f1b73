// The Solana One-Liner Open
// Writes one original line of copy pitching Solana (at most 200 characters)
// to /output/entry.txt. Deterministic: a fixed string, no network, no
// randomness, nothing read from outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Solana settles your payment in 400 milliseconds — before your thumb even leaves the screen.";

// Gate self-check: UTF-8 text, 1–200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line fails the gate: ${LINE.length} characters.`);
}

const OUT = "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back check: the file on disk must be exactly the line.
if (readFileSync(OUT, "utf8") !== LINE) {
  throw new Error("Read-back mismatch: /output/entry.txt does not match the line.");
}
console.log(`Wrote ${LINE.length} characters to ${OUT}`);

// Last Slice, One Line — make.fun entry
// Competition: u-adzinsyariif-last-slice-one-line-12be72c5
//
// Writes one line, in the voice of the last slice of pizza left in the
// box that nobody took, to /output/entry.txt.
//
// Deterministic by construction: no network, no clock, no randomness,
// no environment reads — the same bytes on every run. The file holds
// exactly the line, with no trailing newline, so the gate reads the
// line itself and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The box closed, the fridge hummed, the light went out, and I finally understood: I wasn't dinner, I was the evidence they ordered pizza.";

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(LINE);

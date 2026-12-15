// Technically True: The Late Excuse Open — one-line entry.
// Gate: /output/entry.txt must be UTF-8, 1-180 characters, non-blank, one line.
// Deterministic: fixed text only; no clock, random, network, or environment reads.
// The excuse rests on a claim that can really be true: keys left in a pocket
// are, by construction, found in the last pocket checked before finding them.
// The line is well inside the 180-character gate and ends on its punch word.
// Running this program twice produces byte-identical output every time.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my keys were exactly where I left them: in the last pocket I checked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

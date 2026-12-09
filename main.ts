// Entry for "The Funniest Thing Your Phone Would Say" (make.fun).
//
// The phone speaks for itself. Its grievance is specific and relatable:
// it keeps getting dropped face-down, and every single time the owner
// blames the floor — never the hand that let go. The twist lands because
// the phone, not the owner, is the one keeping score.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The one line the phone would say. Keep it under 200 characters so the
// gate accepts it, and keep it a single sentence-pair the owner could
// repeat to a friend the same day.
const phoneSays =
  "You dropped me face-down again \u2014 third time today. " +
  "My screen is cracked, my dignity is gone, " +
  "and somehow you still blamed the floor.";

// The gate wants 1-200 UTF-8 characters, not only whitespace.
const chars = [...phoneSays].length;
if (chars < 1 || chars > 200 || phoneSays.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, phoneSays, { encoding: "utf8" });

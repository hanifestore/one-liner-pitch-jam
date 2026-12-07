// The Hundred-Play Pitch Jam — a make.fun one-liner entry.
// One fixed four-line pitch, written verbatim to entry.txt. Nothing is
// random, nothing depends on the clock or the environment, so every run
// produces the same file byte for byte.
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a lost-and-found desk in a train station that only exists
// between 3 and 4AM. Name / Hook / Core loop / Why replay — exactly four
// lines, within the bounty's caps of 120 words and 800 characters.
const PITCH = [
  "Name: The 3AM Lost & Found",
  "Hook: You run the lost and found desk of a train station that only exists between 3 and 4AM, returning lost things to passengers from nowhere.",
  "Core loop: In thirty seconds the bell rings, a ticking umbrella lands on your desk, you flip it open, read its stitched name, and pick which of three doors sends it home before it stops.",
  "Why replay: Every shift draws from a deck of two hundred things, a shoe full of sand, a map of a town that never was, each with one owner among the passengers; no two shifts repeat, and three wrong returns get you fired by a station that forgets you.",
].join("\n");

// The bounty gates entry.txt at 1-800 characters across exactly four
// lines, and caps the pitch at 120 words. Refuse anything else before
// the program touches the filesystem.
function validatePitch(candidate) {
  const length = candidate.length;
  if (length === 0 || length > 800) {
    throw new Error(`expected a pitch of 1-800 characters, got ${length}`);
  }
  const lines = candidate.split("\n");
  if (lines.length !== 4) {
    throw new Error(`expected exactly 4 lines, got ${lines.length}`);
  }
  for (const line of lines) {
    if (line.trim() !== line || line.length === 0) {
      throw new Error("expected no blank lines and no leading or trailing whitespace");
    }
  }
  const words = candidate.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`expected at most 120 words, got ${words}`);
  }
}

validatePitch(PITCH);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");

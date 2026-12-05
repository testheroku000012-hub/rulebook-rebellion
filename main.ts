// Rulebook Rebellion — entry program for "The Hundred-Play Pitch Jam"
// (make.fun competition u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
//
// The program writes one original four-line game pitch to /output/entry.txt:
// Name, Hook (one sentence), Core loop (first 30 seconds), Why replay.
// The pitch stays within the competition caps: exactly 4 lines,
// at most 120 words and at most 800 characters, plain UTF-8 text.
// Deterministic: every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH_LINES: string[] = [
  "Name: Rulebook Rebellion",
  "Hook: Draft three rules from a rulebook that rewrites the dungeon's physics, then survive the five rooms they create — no two runs ever share the same rules.",
  "Core loop: In the first 30 seconds you pick three rules from a hand of five, step into a five-room dungeon, and discover what your rules actually do when the floor turns to lava.",
  "Why replay: A 100-rule deck makes 161,700 possible drafts, colliding rules open new strategies, and every run reshuffles the rooms, loot and boss — with one daily draft the whole world plays once.",
];

const MAX_LINES = 4;
const MAX_WORDS = 120;
const MAX_CHARS = 800;

function wordCount(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

function validatePitch(text: string): string[] {
  const problems: string[] = [];
  const lines = text.split("\n");
  if (lines.length !== MAX_LINES) {
    problems.push(`expected ${MAX_LINES} lines, got ${lines.length}`);
  }
  if (text.length === 0 || text.trim().length === 0) {
    problems.push("pitch is empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    problems.push(`pitch is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    problems.push(`pitch is ${words} words, over the ${MAX_WORDS} cap`);
  }
  const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  labels.forEach((label, i) => {
    if (!lines[i] || !lines[i].startsWith(label)) {
      problems.push(`line ${i + 1} must start with "${label}"`);
    }
  });
  return problems;
}

function outputPath(): string {
  // The grader reads /output/entry.txt. A local run may override the
  // directory with PITCH_OUTPUT_DIR so the file can be inspected here.
  const dir = process.env.PITCH_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const body = PITCH_LINES.join("\n");
  const problems = validatePitch(body);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid pitch: ${problem}`);
    }
    process.exit(1);
  }

  const text = body + "\n";
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
  console.log(`wrote ${path}: ${text.length} chars, ${wordCount(text)} words, 4 lines`);
}

main();

// The Moon Gets One Star — arena champion (see ARENA.md).
// One line, 86 characters / 86 bytes: a one-star review of the Moon.
// Once a month it photobombs the sun and acts like it planned the
// whole thing. The program is deterministic: it always writes the same
// single line to entry.txt, using only the Node standard library, with
// no network access and no model call. It validates the gate itself
// before writing (UTF-8, 1-120 characters, single line, plain ASCII so
// the byte count equals the character count) and fails loudly otherwise.
// It respects MAKEFUN_OUTPUT_DIR (the grader sets it to /output);
// locally it defaults to /output as well, so test runs must set
// MAKEFUN_OUTPUT_DIR to a scratch directory instead.
// Joke design, per the judge brief in order: (1) a one-star review of
// the Moon itself — the Moon photobombing the Sun is the Moon's own
// doing, not a trip, a person, or somewhere else; (2) the laugh is the
// visual gag plus the credit-taking punch, landing on first read;
// (3) it reads like a genuine one-star review, "One star." up front,
// a clear grievance and a reason for the single star; (4) the grievance
// is specific and surprising — an eclipse, not the obvious jokes about
// craters, cheese, or how bright the Moon is (the "once a month" is the
// joke's framing of the Moon's monthly cycle, not an astronomy claim);
// (5) 86 characters, every
// word earns its place, the punchline lands well before the limit.
// The six shortlist finalists carry their pairwise arena win counts
// (15 two-way games, C7 5-0, C1 4-1, C6 3-2, C2 2-3, C4 1-4, C3 0-5);
// pick() takes the most wins, breaking ties toward the shorter text,
// mirroring the competition's own bytes tie-break.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  wins: number; // pairwise arena wins, two-way games only
};

const CANDIDATES: Candidate[] = [
  {
    text: "One star. Once a month it photobombs the sun and acts like it planned the whole thing.",
    wins: 5,
  },
  {
    text: "One star. It shows up full of itself once a month, then spends two weeks disappearing on me.",
    wins: 4,
  },
  {
    text: "One star. It keeps shrinking every night like it's ghosting me, then comes back full like nothing happened.",
    wins: 3,
  },
  {
    text: "One star. It borrows the sun's light, shows up late every night, and still expects applause at midnight.",
    wins: 2,
  },
  {
    text: "One star. It disappears for a whole night every month and nobody at customer service will explain where it went.",
    wins: 1,
  },
  {
    text: "One star. Same face every night for four billion years. Zero updates, zero effort, still expects to be stared at.",
    wins: 0,
  },
];

function pick(candidates: Candidate[]): string {
  let best: Candidate | null = null;
  for (const c of candidates) {
    // A candidate that fails the gate can never be the entry, however
    // many arena games it won: skip it instead of letting it win.
    if (c.text.length < 1 || c.text.length > 120 || c.text.includes("\n")) {
      continue;
    }
    if (
      best === null ||
      c.wins > best.wins ||
      (c.wins === best.wins && c.text.length < best.text.length)
    ) {
      best = c;
    }
  }
  if (best === null) throw new Error("no candidates");
  return best.text;
}

const OUT_DIR = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").trim() || "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const text = pick(CANDIDATES).trim();
  // Gate: UTF-8, 1-120 characters, not only white space, single line.
  // Bytes matter too: on an exact Judge win-rate tie the smaller text
  // places first, so keep it short.
  const bytes = Buffer.byteLength(text, "utf8");
  if (text.length < 1 || text.length > 120) {
    throw new Error(`review must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only white space");
  }
  if (bytes !== text.length) {
    throw new Error("review must be plain ASCII so bytes equal characters");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
}

main();

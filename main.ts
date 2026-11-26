// Laugh Track: The Crypto Trading Joke Contest
// One line about crypto and trading life, written to /output/entry.txt.
// The joke: a trader keeps "buying the dip" until the dip becomes a staircase.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I bought the dip, then the dip dipped, and now my portfolio is a staircase — and the stairs only go down.";

// The gate needs 1–200 characters of real text, so fail loudly if we ever drift.
if (joke.length < 1 || joke.length > 200 || !joke.trim()) {
  throw new Error(`joke is ${joke.length} chars, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`wrote ${joke.length}-char joke to /output/entry.txt`);

// programmer-horoscope — make.fun entry for the
// "Funniest One-Line Programmer Horoscope" bounty
// (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).
//
// The whole entry is one line: a horoscope that reads like a real
// star-sign forecast until the last few words, when the 3 a.m. page
// turns out to be the programmer's own half-asleep deploy.
//
// The program writes that line to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 159 characters. The joke lands
// late on purpose: the horoscope sounds genuine until the final clause
// reframes the stars as witnesses to an on-call page.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Scorpio: this week the universe finally answers your 3 a.m. page \u2014 it was the deploy you approved while half asleep.";

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

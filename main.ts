// egg-breakfast-line — a one-line breakfast upgrade for make.fun
//
// Bounty: one egg, one seriously upgraded breakfast, in a single line.
// The constraint is the point. With 140 characters you cannot list a
// shopping trip, a technique essay, and a plating diagram. Whatever
// makes the morning better has to already be in the kitchen.
//
// So this entry starts from what is actually sitting there: one egg,
// yesterday's leftover rice, a splash of soy, and pickled greens.
// Whisked together and fried thin, the rice stops being a sad reheated
// side and becomes structure — crisp edges, a crepe-like sheet you can
// roll. The pickles cut through the richness, the soy seasons the
// whole thing without another pan, and breakfast tastes deliberate
// instead of improvised, even though it absolutely is improvised.
//
// That little promotion, from leftover lunch to proper breakfast, is
// the upgrade. The code's only job is to protect it: make sure the
// line that reaches the checker is exactly the line that was
// confirmed — one line, within the limit, nothing invisible attached.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

const LINE =
  "Whisk one egg with leftover rice and soy, fry thin as a crepe, roll around pickled greens: yesterday's lunch, promoted to breakfast.";

function check(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) problems.push("line is empty");
  if (line.length > LIMIT) {
    problems.push(`line is ${line.length} characters, limit is ${LIMIT}`);
  }
  if (/[\r\n]/.test(line)) problems.push("line contains a line break");
  if (line !== line.trim()) problems.push("line has leading/trailing whitespace");
  if (line.includes("  ")) problems.push("line contains a double space");
  if (line.includes("\t")) problems.push("line contains a tab");
  if (!/^[\x20-\x7E]+$/.test(line)) {
    problems.push("line contains characters outside printable ASCII");
  }

  return problems;
}

function main(): void {
  const problems = check(LINE);
  if (problems.length > 0) {
    console.error("Entry failed validation:");
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");

  // Read it back: the checker grades the file, not our intentions.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE + "\n") {
    console.error("Entry on disk does not match the confirmed line.");
    process.exit(1);
  }

  console.log(`Wrote ${outPath}`);
  console.log(`${LINE.length}/${LIMIT} characters, ${LINE.split(" ").length} words, single line`);
  console.log(LINE);
}

main();

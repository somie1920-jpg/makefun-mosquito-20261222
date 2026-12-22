import fs from "node:fs";
import path from "node:path";

// One line, at most 100 characters, spoken by the mosquito that found its
// target at 3 a.m. It names the time (3:07 a.m.), the place in the room
// (behind your ear by the headboard) and the bite spot (your ankle) - the
// joke is the misdirection: the buzz is at the ear, the bite is elsewhere.
const entry =
  "3:07 a.m., behind your ear by the headboard — I bit your ankle so you'd slap the wrong postcode.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 100) {
    problems.push(`must be 1-100 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (!/\b\d{1,2}:\d{2}\s*a\.m\./i.test(line)) problems.push("must name the time");
  if (!/\bI bit\b/.test(line)) problems.push("must name the bite");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 100`);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Worst Superpower — one line, at most 140 characters.
// The program reads the line from one-line.txt, checks it against the
// gate, and writes it to /output/entry.txt for the sealed scorer.
// Stdout alone is not enough: a program that only prints its line
// scores Valid 0 and never reaches the judge.
const LIMIT = 140;

const source = readFileSync(new URL("./one-line.txt", import.meta.url), "utf8");
const text = source.endsWith("\n") ? source.slice(0, -1) : source;

const problems: string[] = [];
if (text.length === 0) problems.push("line is empty");
if ([...text].length > LIMIT) problems.push(`line is ${[...text].length} chars, over the ${LIMIT} limit`);
if (text.trim() !== text) problems.push("line has leading or trailing whitespace");
if (text.includes("\n") || text.includes("\r")) problems.push("line spans more than one line");
if (/ {2,}/.test(text)) problems.push("line has a double space");
if (!/[.!?]$/.test(text)) problems.push("line does not end with punctuation");

if (problems.length > 0) {
  for (const p of problems) console.error(`INVALID: ${p}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");

console.log(text);
console.log(`Wrote ${[...text].length}/${LIMIT} characters to entry.txt`);

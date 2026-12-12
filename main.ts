// make.fun entry for "Your Dog's One-Line Yelp Review of Living With You"
// (competition u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde).
//
// Entrypoint per RULES.txt: a program in a new repository (main.py or
// main.ts) writes one text to /output/entry.txt. The sealed scorer checks
// that /output/entry.txt is UTF-8 text of 1 to 199 characters, not only
// white space. main.ts runs on Node 22.18 or later.
//
// Local only: no network, no sign-in, no wallet, no submission.
// The output directory is /output in the grading sandbox; locally it can
// be overridden with MAKEFUN_OUTPUT_DIR, falling back to an "output"
// folder beside this file (resolved from import.meta.url, never the cwd).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "★★★★☆ He apologizes to the table he bumps into, then steps over me like a rug with opinions. Would still live here again: Sunday bacon falls like weather.";

function resolveOutDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override) return resolve(override);
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(dirname(fileURLToPath(import.meta.url)), "output");
  }
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
// Guard the sealed scorer's gate locally before writing: the entry must be
// 1-199 characters, a single line, no surrounding whitespace. Count code
// points, not UTF-16 units, so the star rating counts as five characters.
// Failing loudly here beats a rejected entry later.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry must be 1-199 characters, got ${charCount}`);
}
if (ENTRY.trim() !== ENTRY || /\n/.test(ENTRY)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// No trailing newline: the entry is exactly the one line, 154 characters.
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${charCount} characters to ${outFile}`);

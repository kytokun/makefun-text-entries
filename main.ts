import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
 * "One-Star Review, Written by the Cat"
 * Gate: /output/entry.txt, UTF-8, roughly 20 words.
 * Judge: pairwise in the owner's voice on which review is funnier; must stay on
 * subject (cat, owner, home office), carry a feline grievance and land a punchline.
 */
const LIMIT = 280;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function assertLength(text: string, limit: number): void {
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
}

function readEntry(): string {
  return "One star. This home office has exactly one warm seat. I claimed it in March; he still asks for it back every morning at nine.";
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

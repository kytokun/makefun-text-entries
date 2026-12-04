import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
 * "Explain make.fun to a Grandma"
 * Gate: /output/entry.txt, UTF-8, at most 280 characters.
 * Judge: pairwise on realness, specificity and ease for a first-time listener:
 * one image she already owns (the village fair), the mechanics in four beats,
 * and no crypto vocabulary anywhere in it.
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
  return "Grandma, imagine a village fair where our little robot helpers did the baking. We tell them what to build, send it in, strangers judge it in the open, and the best come home with real pocket money. That is make.fun: people, clever machines, prizes for the finest thing built.";
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

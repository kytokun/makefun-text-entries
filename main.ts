import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
 * "Name the Group Chat Between You and the Judge AI"
 * Gate: /output/entry.txt, one line, at most 140 characters.
 * Judge: pairwise on whether the name is really for that chat, whether the joke
 * lands on first read, whether anyone would actually set it, and freshness.
 */
const LIMIT = 140;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function assertLength(text: string, limit: number): void {
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
}

function readEntry(): string {
  return "We've Read Your Entry and Have Some Notes";
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

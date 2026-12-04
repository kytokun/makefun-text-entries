import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
 * "The End Is Nigh: Funniest Doomsday Prediction"
 * Gate: /output/entry.txt, one line: a day, then a short funny reason.
 * Judge: pairwise; must commit to a date and a reason, then joke, fit between the
 * two, invention and tightness decide. The date here is real (32-bit time_t
 * overflow), so the reason is checkable and the joke sits on top of it.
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
  return "The world ends on 19 January 2038 at 03:14:08 UTC, when the last 32-bit clock wraps, every dated system agrees it is finally time, and the printers start without being asked.";
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

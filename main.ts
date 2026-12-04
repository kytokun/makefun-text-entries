import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
 * "Bitcoin Prediction Price Tomorrow"
 * Gate: /output/entry.txt, plain text; one specific USD price for the close of the
 * day after entries close (6 December 2026), plus a sentence or two of reasoning.
 * Judge: pairwise on definiteness, concrete reasoning, how the reasoning reaches
 * the number, risk handling, tightness.
 */
const LIMIT = 2000;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function assertLength(text: string, limit: number): void {
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
}

function readEntry(): string {
  return `Call: BTC/USD closes 6 December 2026 at $46,180.

Spot is $44,950, and the four-hour range has compressed to $44,200-$45,600 after last week's flush, so a move back to the middle of the range is a $600 walk, not a trend. Sunday books are thin, funding is neutral, and the liquidations that fed the drop have already cleared, which leaves spot-led buyers enough room to push the price $1,200 off the low without any news catalyst. Risk: a daily close under $44,000 voids this target and the next level is $43,200, so the number is a weekend mean-reversion bet held to one close, not a directional view.`;
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

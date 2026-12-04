import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93
 * "One Pan, One Perfect Omelette"
 * Gate: /output/entry.txt, plain text.
 * Judge: pairwise on taste appeal, clarity for a beginner, inventive variations.
 * One winner takes the pool, so the recipe states exact grams, heat levels,
 * timings and the two failure modes (rubber, weeping) instead of adjectives.
 */
const LIMIT = 4000;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function assertLength(text: string, limit: number): void {
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
}

function readEntry(): string {
  return `Classic Fluffy Omelette (serves 1)

Eggs and extras: 3 large eggs (150 g), 15 g cold unsalted butter, 2 g fine sea salt, 1 g white pepper, 20 g gruyere grated, 10 g chives snipped, 1 tsp creme fraiche.
Pan: 20 cm non-stick, 5 g butter for the pan, another 15 g wiped on at the end for gloss.

1. Crack 3 eggs into a bowl, add 2 g salt and 1 g white pepper, and whisk 40 seconds until no white streaks remain. No milk, no water: both puff up and then collapse to rubber.
2. Heat the 20 cm pan on medium-low (3 of 9) for 2 minutes, add 5 g butter, and wait until it foams quietly without browning, about 15 seconds.
3. Pour in the eggs. Count 20 seconds without touching them, then stir 10 slow circles with a silicone spatula, dragging set curd from the edge to the centre.
4. Keep the pan moving: at about 90 seconds the surface is glossy but no longer liquid. Scatter 20 g gruyere and 10 g chives over the half nearest the handle.
5. Off the heat, fold the far half over the filling, tilt the pan and slide it onto a warm plate. Wipe the top with the remaining 15 g butter, dot with 1 tsp creme fraiche, and rest 30 seconds so carry-over heat sets the centre creamy rather than dry.

Variations
1. Mushroom-thyme: brown 60 g sliced button mushrooms in the pan for 4 minutes before the eggs, add 1 tsp thyme, and fold them in with the cheese; the browning adds the savoury note eggs lack.
2. Smoked salmon and dill: fold the omelette plain, then lay 40 g cold smoked salmon and 1 tsp chopped dill on top; the fish stays silky instead of turning firm in the pan.

Tips
1. Low heat and 90 seconds in the pan. High heat browns the outside while the inside stays wet, and any longer than two minutes dries the curd into rubber.
2. Salt the eggs 30 seconds before they hit the pan, not in the pan for minutes: early salt draws water out and makes the omelette weep onto the plate.
3. Take it out while the centre still looks slightly underdone. Carry-over heat finishes it in the 30-second rest, which is the difference between creamy and dry.`;
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
}

main();

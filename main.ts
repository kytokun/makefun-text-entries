import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
 * The Midnight Toast Recipe Contest.
 * Gate: /output/entry.txt, UTF-8, 1..600 characters, not only whitespace.
 */
const entry: string = [
  "Midnight Toast: Burnt-Butter Honey Crunch",
  "1 thick slice sourdough, 2 cm.",
  "Ingredients: salted butter, honey, flaky salt, cinnamon.",
  "1. Melt 2 tbsp butter in a cold pan over medium-low until it foams and smells of toasted hazelnut, 90 seconds.",
  "2. Lay the bread in, 3 minutes a side, weight it with a second pan so the crust lacquers and crisps.",
  "3. Off heat, drizzle 1 tsp honey, dust cinnamon, finish with 3 flakes salt.",
  "Why it works: browning the butter first fries the bread in milk solids, not scorch, so the crunch runs deep. Sweet, salted, hot. One pan, five minutes.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

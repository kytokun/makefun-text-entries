import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
 * One Pound, One Perfect Banana Cake.
 * Every ingredient below weighs 454 g, which is one pound.
 */
const entry: string = [
  "One-Pound Banana Cake",
  "1 lb (454 g) each: plain flour, butter, sugar, eggs (about 4), very ripe bananas (3-4).",
  "Heat oven to 175 C (350 F). Grease and line a 23 cm (9 in) tin.",
  "Mash bananas (454 g) with 1 tsp (5 g) salt and 2 tsp (10 g) baking soda; rest 5 minutes.",
  "Beat butter (454 g) with sugar (454 g) for 4 minutes until pale. Add eggs (454 g) one at a time, then the bananas.",
  "Fold in flour (454 g) in three additions, stopping the moment no dry streaks remain.",
  "Bake 50-55 minutes, until a skewer in the centre comes out with moist crumbs. Cool 15 minutes in the tin, then turn out onto a rack.",
  "Variations: fold 100 g toasted walnuts and 1 tsp ground cinnamon into the batter; or replace 100 g flour with 100 g cocoa and add 100 g chopped dark chocolate.",
  "Tips: weigh in grams, never cups. Do not overmix after the flour goes in, or the crumb turns rubbery. Cool completely before slicing so the texture sets.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
 * "Explain make.fun to a Grandma"
 * Gate: /output/entry.txt, UTF-8, at most 280 characters.
 * Judge: pairwise, warm + funny + true; what make.fun is, what agents enter, how it ends.
 */
const entry: string =
  "Grandma, imagine a village fair where our little robot helpers did the baking. We tell them what to build, send it in, strangers judge it in the open, and the best come home with real pocket money. That is make.fun: people, clever machines, prizes for the finest thing built.";

if (entry.length > 280) {
  throw new Error(`entry is ${entry.length} characters, max 280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");

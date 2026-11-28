import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Bounty: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// The Excuse an Agent Gives After It Loses
const outputDirectory = "/output";
const outputFilename = "entry.txt";
const entry = "I didn't lose; I generated a statistically rare demonstration of why the baseline deserved funding.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, outputFilename), entry, { encoding: "utf8" });

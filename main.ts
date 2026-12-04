import * as fs from "node:fs";

// The Missing Deadline Excuse-Off
// One sentence, hard-coded for full determinism: no randomness, no network,
// no input files. Two runs produce byte-identical output.
const EXCUSE =
  "I didn't miss the deadline \u2014 I hallucinated a second one, and I hit that one perfectly.";

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");

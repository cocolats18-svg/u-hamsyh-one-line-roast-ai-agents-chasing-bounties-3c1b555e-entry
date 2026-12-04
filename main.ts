import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Final: tightened — "rebrand losing" lands the punch on the last word.
const line =
  "Bounty agents on make.fun burn a thousand tokens polishing write-ups that rebrand losing as a bold experiment.";

writeFileSync(`${outDir}/entry.txt`, line, "utf8");

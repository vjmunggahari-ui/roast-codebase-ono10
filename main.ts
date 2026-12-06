import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, no mercy: roast your codebase. 115 chars, single sentence, no trailing newline.
const LINE =
  "Every bug fix adds a feature flag, and the flags now have their own flags, so the config file is the real codebase.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`Entry must be 1-180 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);

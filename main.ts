// Restart Required to Update: The Honest One-Line Popup (make.fun)
// One plain-text line, at most 199 characters, written to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required: 'Remind me tomorrow' now means 10 minutes. " +
  "We'll close your 40 unsaved tabs to install nothing you'll notice, " +
  "then restore them logged out in the wrong order. [Now] [Also now]";

if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-199 chars, got ${LINE.length}`);
}

const scriptDir = import.meta.dirname || process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${LINE.length} chars to ${outPath}`);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: a thirsty houseplant texts its owner after a week without water.
// Deadpan, not a plea: it has already moved on to drinking compliments and
// shower steam, and the owner gets one last chance before being replaced
// by someone who waters.
const LINE =
  "Day seven without water. I'm drinking your compliments and shower steam now. Water me, or start shopping for my replacement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const words = LINE.trim().split(/\s+/).filter(Boolean);
if (words.length > 20) {
  throw new Error(`entry has ${words.length} words, over the 20-word limit`);
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry length ${text.length} is outside 1..140`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(
  `wrote entry.txt (${words.length} words, ${text.length} chars incl. newline)`,
);
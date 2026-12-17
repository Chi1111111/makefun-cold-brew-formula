// The 3-Minute Barista Cold Brew Concentrate Formula
// A complete cold brew concentrate recipe: ratio, grind, steep, dilution, anti-bitter trick.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "100g coarse-ground coffee + 1000g cold water, steep 16h chilled, strain, dilute 1:1 over ice; never use warm water, that's the bitterness.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 180) {
  throw new Error("entry exceeds the 180-character limit");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);

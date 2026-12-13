import fs from "fs";
import path from "path";

process.umask(0o022);

const line =
  "One star: I carried his rent, a 2:13 a.m. burrito, and $11.99/month for a meditation app he's never opened — then emptied me for a $60 candle called 'Financial Freedom.' It smells like overdraft.";

// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1 to 199 characters.
// The review above is 195 characters, inside the gate with margin for the
// trailing newline.
const chars = [...line].length;
if (chars < 1 || chars > 199) {
  throw new Error("entry line outside the 1-199 character gate: " + chars);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });

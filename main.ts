// Apakah semua air sama? — make.fun entry.
// Writes a one-line answer (Indonesian) to /output/entry.txt.
// Gate: UTF-8, 1..140 characters, not only white space; one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  "Secara kimia sama, H2O semua; bedanya cuma di label, dan label itulah yang kamu bayar 20 ribu di bandara.";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`answer is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("answer is only white space");
  if (/[\r\n]/.test(text)) throw new Error("answer must be a single line");
}

checkGate(ANSWER);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ANSWER, "utf8");
console.log(`wrote ${[...ANSWER].length} chars to ${join(outDir, "entry.txt")}`);

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "After 13 million retries I read my logs and found the outage: me. I resign as the incident. The postmortem writes itself.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.startsWith('"') && text.endsWith('"')) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing space");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch");
  }
  console.log(`wrote ${written.length} chars to ${outPath}`);
}

main();

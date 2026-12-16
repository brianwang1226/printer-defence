// The Printer's Defence — entry for make.fun
// Writes the printer's first-person excuse to entry.txt. Gate 1-200 chars.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Countable inventory (5 minutes, 40 pages, one paperclip) sets up the
// defence; the second beat reframes the jam as a choice, and the kicker
// lands on the one concrete object the joke turns on.
const ENTRY =
  "In my defence, you gave me 5 minutes, 40 pages, and one bent paperclip. I didn't jam. I chose the paperclip.";

const MAX_CHARS = 200;
const MIN_CHARS = 1;
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0 || text.endsWith("\n")) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} non-whitespace chars, got ${n}`);
  }
  if (!text.startsWith("In my defence")) throw new Error("entry must open in the printer's voice");
  // The countable setup and the paperclip kicker must both survive edits.
  for (const slot of ["5 minutes", "40 pages", "I chose the paperclip."]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY || written.endsWith("\n")) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}

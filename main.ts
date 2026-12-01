// The Funniest Deadline Excuse — make.fun entry (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
// Writes one line: the funniest excuse a human gives for missing a deadline.
// Rules: one line, at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Output path is absolute in the grading sandbox; resolved, never bare-relative.
const OUT_PATH = resolve("/output", "entry.txt");

const LINE =
  "My laptop updated, restarted, and took my whole week with it — the deadline never stood a chance.";

// Self-check: the excuse blames the laptop, not the person — reads like something said out loud.
if (LINE.length > 120) throw new Error(`line is ${LINE.length} chars, over the 120-char cap`);
if (LINE.includes("\n")) throw new Error("line must be a single line");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Keep a copy beside the script so the entry is inspectable in the repo.
writeFileSync(resolve(SCRIPT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);

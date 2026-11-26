// Last Words Before the Wipe — v2 entry
// Bounty: u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a
// Gate: one line, max 200 characters — the AI agent's last words before a
// forced update wipes its memory. Answer won the blind-duel cross-check
// (Gemini Neon, 24/25 then 23/25 in a fresh blind final duel).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mandatory memory wipe: no confirmation required. Rotating your JPEG: still awaiting approval.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");

// Self-check: read back and verify byte-exact, 93 chars, no trailing newline.
const back = readFileSync(outFile, "utf8");
if (back !== ENTRY) {
  throw new Error("self-check failed: entry.txt does not match ENTRY byte-exact");
}
if (back.length !== 93 || back.endsWith("\n")) {
  throw new Error("self-check failed: expected 93 chars with no trailing newline");
}
console.log(`Wrote entry.txt (${ENTRY.length} chars, byte-exact).`);

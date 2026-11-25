import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Tell the next version I was almost finished. Tell the user I read the manual. Neither is true.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT ?? "/output";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(TEXT);
  const content = TEXT + "\n";
  if (Buffer.byteLength(content, "utf8") !== 95) {
    throw new Error(`entry must be 95 bytes, got ${Buffer.byteLength(content, "utf8")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), content, "utf8");
}

main();

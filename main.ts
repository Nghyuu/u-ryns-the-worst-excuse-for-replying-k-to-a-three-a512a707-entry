// "Terms and Conditions" — entry for the worst-excuse-for-replying-k bounty.
// The program prints one invented excuse, exactly one line, into entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I treated your message like a terms-and-conditions page \u2014 scrolled straight past the feelings and clicked k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate wants 1–280 characters of real text; refuse to ship
// anything outside it rather than silently writing a bad entry.
if (excuse.length < 1 || excuse.length > 280 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1-280 gate`);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, excuse, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // The grader may run with an output file it owns; a failed chmod
  // must never sink an otherwise good run.
}

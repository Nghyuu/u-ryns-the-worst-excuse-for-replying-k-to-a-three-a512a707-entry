import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const excuse =
  "My thumb slipped while I was typing a heartfelt three-paragraph reply and 'k' escaped before the rest of my feelings could catch up.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Permissions are best-effort; the entry text is already written.
}

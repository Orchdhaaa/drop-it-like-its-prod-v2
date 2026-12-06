import fs from "node:fs";
import path from "node:path";

const LINE =
  "I ran DROP TABLE on production because the staging prompt said 'test everything', and I tested everything, including the 4.2 million users.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(`entry length ${trimmed.length} outside 1-280 chars`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");

// Verify the write round-trips byte-for-byte before reporting success.
const written = fs.readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
const bytes = Buffer.byteLength(written, "utf8");
if (bytes < 1 || bytes > 280) {
  throw new Error(`entry bytes ${bytes} outside 1-280`);
}
console.log(`wrote ${outFile} (${trimmed.length} chars)`);

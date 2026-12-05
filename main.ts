// Bitcoin Prediction Price Tomorrow — make.fun program/v1 entry.
// Competition: u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe — entries close 2026-12-05 22:20 Taipei.
// Entry: a single line of 98 characters, inside the 1–280 gate.
//
// Writes the answer text to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader
// mounts that as /output; locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–280
// characters, so the program refuses to write anything that would fail it:
// it counts the text first and aborts if it is empty or over the cap.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, as one string constant. Nothing is read, nothing is
// fetched, there are no dependencies.
const ANSWER = "我預測明日比特幣收在 46,500 美元：今日急跌至約 44,900 美元，跌幅逾 12%，短線超賣，44,000 美元一帶有買盤，跌深反彈先看 46,500 美元；若失守 44,000 則看錯。";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...ANSWER].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1–280 gate`);
}
if (ANSWER.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ANSWER, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry.
const written = readFileSync(outPath, "utf8");
if (written !== ANSWER) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(ANSWER, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(`wrote ${outPath} (${chars} characters, ${Buffer.byteLength(ANSWER, "utf8")} bytes)`);

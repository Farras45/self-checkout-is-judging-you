// The Self-Checkout Is Judging You — make.fun entry.
// Writes one funny line in the voice of a smug self-checkout machine
// to /output/entry.txt. Gate: UTF-8 text, 1–200 characters, not only
// whitespace. Runs on Node 22.18+ (native TypeScript type stripping).
import { mkdirSync, writeFileSync } from "node:fs";

// Winner: blind-pairwise winner (4–0) of 5 variants. Rule 30: the machine
// catches the HUMAN in a shameful act — a timestamped sensor log, clock
// time, duration; the punch is a verdict on the human, never a label
// on the goods. Three beats, a specific noun/number/name in every beat:
//   beat 1 — the act (lipstick scanned as a cucumber, 20:11)
//   beat 2 — the escalation (blaming the touchscreen, three minutes)
//   beat 3 — the punch, 6 words (the touchscreen has a lawyer now)
const BEATS: string[] = [
  "Sensor log, 20:11: you scanned your wife's lipstick as a cucumber,",
  "then blamed the touchscreen for three minutes.",
  "The touchscreen has a lawyer now.",
];

function buildLine(beats: string[]): string {
  const line = beats.join(" ").replace(/\s+/g, " ").trim();
  return line;
}

const LINE = buildLine(BEATS);

// Gate validation, checked against the written file's own rules:
// single line, 1–200 chars, not only whitespace, no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, gate allows 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);

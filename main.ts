// The Friday Ship Lie-Off — make.fun entry (Node 22).
//
// Friday afternoon. The deploy button is right there, and the only thing
// standing between the developer and the weekend is a lie he can believe:
// he will watch the dashboard all weekend. That is what the second
// monitor is for. He never looks at the second monitor.

import { mkdirSync, writeFileSync } from "node:fs";

// The lie, exactly as the developer tells it to himself.
const LINE =
  "It's Friday, I'll watch the dashboard all weekend — that's what the second monitor is for, and I never look at the second monitor.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters; gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
}

main();

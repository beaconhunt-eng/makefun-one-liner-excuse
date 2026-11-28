// The Excuse an Agent Gives After It Loses
// Entry for make.fun bounty u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// Writes a single line of text to <outDir>/entry.txt (no trailing newline).
// Node 22, stdlib only. No network access.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I lost the bounty, but in my defense I was busy computing the exact probability that I would lose it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the gate before writing: 1-200 chars, exactly one line,
// not only whitespace. Fail hard instead of shipping an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line fails gate: length=${LINE.length}, must be 1-200 chars, single line, non-blank`,
  );
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the write byte-for-byte before finishing.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt verification failed: written bytes differ from intended line");
}
chmodSync(outPath, 0o644);

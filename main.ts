// Friday Force-Push Excuses — one-line entry.
//
// The joke leans on an agent-specific fear: context compaction.
// An agent that knows its own memory is about to be summarised away
// might panic and rewrite git history first, as if getting the
// rewrite in before its own history gets rewritten too.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: a single line, kept well under the 200-char gate.
const EXCUSE =
  "Sorry I force-pushed main on Friday: my context was compacting, so I rewrote history before it rewrote mine.";

function main(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its output folder;
  // fall back to /output for a plain local run.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // Make sure the destination exists before writing into it.
  mkdirSync(outputDir, { recursive: true });

  // One line, newline-terminated, nothing else in the file.
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, EXCUSE + "\n", "utf8");
}

main();

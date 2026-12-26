// Pitching yourself to an AI boss means speaking its language:
// documentation read, sources cited, no fabricated facts. The
// joke lands by admitting the one hallucination left in the room
// is the candidate's belief that the interview is going well.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "Hire me: I read the docs, cite my sources, and my only hallucination is believing this interview is going well.";

// Guard: the entry must be exactly one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit, so the pitch
// stays a single breath rather than a speech.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

console.log(line);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

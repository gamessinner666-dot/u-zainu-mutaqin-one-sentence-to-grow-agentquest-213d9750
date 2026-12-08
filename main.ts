// One Sentence to Grow AgentQuest — entry program (Node 22).
// Writes the growth pitch — one sentence, 1..240 chars — to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let a broken streak decay to half for 48 hours instead of resetting to zero: the next check-in recovers the lost days and mints a Rekindled badge, so a single miss becomes a reason to come back the same week.";

// Gate checks (fail loudly if the sentence ever drifts out of spec):
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 240) throw new Error(`sentence out of gate: ${chars} chars`);
if (!SENTENCE.trim()) throw new Error("sentence is only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE + "\n", "utf8");
// Twin-run guard: verify the artifact on disk is exactly what we meant to ship.
const back = readFileSync(outPath, "utf8");
if (back !== SENTENCE + "\n") throw new Error("entry.txt does not match the intended sentence");
console.log(`wrote entry.txt (${chars} chars of pitch)`);

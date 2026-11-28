import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word from your ex: the word an ex would use to describe you.
// Chosen for the judge brief: a real ex-word, self-deprecating,
// painfully true for someone who works around the clock, relatable,
// and it lands instantly with no explanation needed.
// One word only, 10 characters, no spaces, no punctuation.
const word = "workaholic";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");

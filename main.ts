// One-Shot TypeScript Prompt Formula
// Writes a reusable prompt formula to /output/entry.txt (1-1000 UTF-8 chars).
// Run: node main.ts   (Node 22.18+ runs TypeScript as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORMULA: string =
  "You are a senior TypeScript engineer. Build [APP] — [FEATURES] — in a single pass, production-ready. " +
  "NON-NEGOTIABLE: strict mode on; no `any`, no `as` casts, no `// @ts-ignore`, no non-null `!`; " +
  "every function fully typed; every error handled (Result type or try/catch, no silent catch, no unhandled rejection); " +
  "no TODOs, stubs, or placeholder code; every dependency declared in package.json. " +
  "STRUCTURE: define the public API and data types first, then implement; one responsibility per module. " +
  "TESTS: unit tests for every public function including edge cases and failure paths; type tests for the public API. " +
  "GATE: `tsc --noEmit --strict`, `eslint`, and `npm test` must ALL pass — a red gate means not shipped. " +
  "VERIFY: run all three gates, fix every failure, re-run until green, then paste the passing outputs as proof before saying done. " +
  "ADAPT: [STACK] swaps framework; [MODE=strict|minimal] relaxes lint only, never typing. Ship only when green.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile: string = join(outDir, "entry.txt");

function main(): void {
  const text: string = FORMULA.trim();
  const chars: number = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, text, "utf8");
  console.log(`Wrote ${chars} characters to ${outFile}`);
}

main();

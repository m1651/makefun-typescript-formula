[![Competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/m1651/makefun-typescript-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/m1651/makefun-typescript-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A small program that writes out a reusable prompt formula: the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes the prompt formula to `/output/entry.txt` (948 characters). The formula:

- Sets the agent's role (senior TypeScript engineer) and the one-shot goal.
- Names concrete, non-negotiable engineering constraints: strict mode, no `any`, no `as` casts, no `// @ts-ignore`, no non-null `!`, fully typed functions, explicit error handling, no TODOs or stubs.
- Requires tests (unit tests for every public function, type tests for the public API) and a clean build + lint gate (`tsc --noEmit --strict`, `eslint`, `npm test` — all must pass).
- Defines a verification loop: run the gates, fix every failure, re-run until green, and paste the passing outputs as proof before calling the app shipped.
- Stays reusable across projects through placeholders (`[APP]`, `[FEATURES]`, `[STACK]`, `[MODE=strict|minimal]`).

## Run it

```sh
node main.ts   # Node 22.18+ runs TypeScript as-is; no install needed
```

It validates the output (1–1000 characters, not only whitespace) and prints the character count.

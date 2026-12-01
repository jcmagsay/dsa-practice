# Repository agent guide

## Purpose

This is a TypeScript/Bun workspace for practicing data structures and algorithms
without exposing answer implementations. Optimize changes for an engineer who
reads a prompt, edits one `solve` function, and runs one problem.

## Source of truth

- Read `docs/specs/problem-contract.md` before changing a problem directory.
- Read `docs/specs/testing-contract.md` before changing the runner or test cases.
- Read `docs/specs/repository-architecture.md` before moving files or changing
  catalog/import behavior.
- Treat `solutions/catalog.ts` as generated metadata. Update its generator or the
  relevant migration rather than making an isolated manual edit.

## Non-negotiable conventions

- A problem directory contains `README.md`, `solution.ts`, and `tests.test.ts`.
- `solution.ts` exposes one readable, explicitly parameterized `solve` function.
- Keep registry metadata, normalization, fixtures, and assertions out of
  `solution.ts`.
- Never add an answer implementation unless the user explicitly asks for one.
- Never label generated or unreviewed assertions as verified.
- Treat location as status: reviewed problems belong in `solutions/`; incomplete
  problems belong in `no-tests/`. Promote with `bun promote`, never a manual move.
- Keep reviewed READMEs scannable: categorize cases and retain compact input and
  expected-output bullets. Keep detailed rationales in executable test files.
- Keep input constraints accurate. Mark unknown constraints as unverified rather
  than guessing.
- Preserve the upstream prompt and MIT attribution when regenerating content.

## Verification

- One exercise: run `bun hard <id-or-slug>` and `bun run typecheck`; run
  `bun full <id-or-slug>` when performance is reviewed.
- Test-suite changes: also run `bun lite <id-or-slug>`.
- Runner, registry, generator, or layout changes: run `bun run typecheck`, affected
  problem checks, `git diff --check`, and relevant architecture invariants.
- Reviewed expectation changes: run `bun run verify:reviewed <upstream-path>` when
  an upstream checkout is available.

## Code review rules

- Flag solution files containing test cases or registry configuration.
- Flag expected values unsupported by the prompt, an independent oracle, or
  reviewed reasoning.
- Flag tuple-rest signatures when ordinary named parameters can express the API.
- Flag changes that make pending scaffolds appear tested.

---
name: dsa-migration-batch
description: Plan, continue, and report bounded migrations of DSA problems from no-tests into solutions. Use when the user asks for another migration batch, wants to promote pending problems over time, or wants work constrained to a small daily AI-usage boundary.
---

# DSA migration batch

Move a deterministic, deliberately small set of problems through the repository's
review and promotion contract without starting an open-ended catalog migration.

## Start or resume

1. Run `bun run migration:batch`. It creates a default 3-problem batch when none
   exists; otherwise it refreshes and reports the active batch.
2. To create the next batch after the current one is complete, run
   `bun run migration:batch --new`. Optional selectors are `--count 1..10`,
   `--difficulty easy|medium|hard`, and `--start-after <id>`.
3. Read `docs/migration-batch.md` for the persisted IDs, live status, and file
   links. Never replace an unfinished batch merely to select easier problems.

## Process the batch

Handle one problem at a time. For each pending ID, use the `dsa-practice` skill's
review workflow: verify the prompt and constraints, type the signature, create at
least 5 obvious and 5 edge cases with independent expectations, regenerate its
README, verify it, and run `bun promote <id>`.

After every promotion, run:

```bash
bun run migration:batch
bun run audit:test-depth --write
```

Stop when the active batch is complete. Do not automatically create another
batch in the same task unless the user explicitly asks; this is the daily usage
boundary. Report completed IDs, pending IDs, and the number of problems in the
batch. Do not claim that selection, typing, or moving alone constitutes review.

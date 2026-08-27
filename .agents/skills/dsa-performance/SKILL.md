---
name: dsa-performance
description: Create, calibrate, run, or audit complexity-aware hard-timeout performance contracts for TypeScript DSA problems. Use when the user asks about Big O enforcement, slow solutions, time limits, benchmark inputs, or performance-test coverage. Do not treat stopwatch timing alone as proof of asymptotic complexity.
---

# DSA performance

Add an optional `performance.test.ts` beside a problem's correctness tests. Keep
all benchmark inputs, validators, deadlines, and complexity claims out of
`solution.ts`.

## Contract design

1. Read the prompt constraints and identify the expected time and space Big O.
   Do not guess when the problem does not require a specific complexity.
2. Choose deterministic, constraint-valid adversarial input that separates the
   expected approach from a common slower approach. Avoid random inputs unless
   fixed-seed generation materially improves coverage.
3. Validate the result inside every performance case. A fast wrong answer fails.
4. Set `timeoutMs` from measurements on the target environment with generous
   headroom for normal load and process startup. Prefer at least 5–10x the
   optimized reference p95 and never tune a deadline merely to fail one observed
   candidate.
5. Use multiple input sizes when growth ratios are needed to distinguish nearby
   complexity classes. Record the input-size ratio so the runner can report an
   empirical exponent such as `O(n^1.9)`. Prefer this evidence over a tight
   machine-dependent deadline; retain a generous timeout as a safety boundary.
   Document that the exponent is a two-point scaling estimate, not mathematical
   proof of Big O.

## Run and report

```bash
bun perfcheck <id-or-slug>
bun run perf:list
bun run perf:list --write
```

The runner uses a child process so synchronous infinite loops can be terminated.
Timeout failures must name the deadline, input scale, and expected complexity,
and suggest improving the algorithm rather than asserting a specific solution.
`NotImplementedError` remains pending. Report correctness failures separately
from timeouts and report performance-spec coverage separately from ordinary test
coverage.

After adding or removing a contract, run `bun run perf:list --write` to refresh
`docs/performance-report.md`. Treat the executable presence of
`performance.test.ts` as the source of truth; do not mark coverage by hand.

When adding a contract, run `bun run typecheck`, `bun fullcheck <id>`, and
`bun perfcheck <id>`. Do not add performance coverage to an unreviewed scaffold
unless its signature, constraints, validator, and expected complexity have been
independently reviewed.

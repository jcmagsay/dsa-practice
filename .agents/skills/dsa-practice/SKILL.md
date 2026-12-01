---
name: dsa-practice
description: Create, review, reorganize, or validate TypeScript DSA practice problems in this repository, including prompts, signatures, constraints, obvious cases, edge cases, and one-problem runner behavior. Do not use for solving a problem unless the user explicitly requests the answer.
---

# DSA Practice

Preserve this repository as an answer-free interview workspace centered on one
readable `solve` function per problem.

## Workflow

1. Identify the problem by ID, slug, title, or directory.
2. Read its `README.md`, `solution.ts`, and `tests.test.ts` before editing.
3. Read the relevant specification:
   - Layout, catalog, generator, or import work:
     `../../../docs/specs/repository-architecture.md`
   - Prompt, signature, type, or file-boundary work:
     `../../../docs/specs/problem-contract.md`
   - Cases, runner, fixture, or verification work:
     `../../../docs/specs/testing-contract.md`
4. Keep answer implementations blank unless the user explicitly requests a
   solution.
5. Make constraints and expectations traceable to the prompt or a trustworthy
   source. Mark uncertainty rather than guessing.
6. Run `bun run typecheck` and `bun hard <id-or-slug>` for an edited problem.
   Run `bun lite <id-or-slug>` when suite selection changes. Run
   `bun full <id-or-slug>` when a performance contract exists.

## Review and promote an incomplete problem

1. Work in its `no-tests/<difficulty>/<id>-<slug>` directory.
2. Replace `unknown` with verified types and keep one readable `solve` signature.
3. Build a problem-specific test matrix before writing assertions:
   - `obvious`: at least 5 cases covering every canonical example, ordinary
     positive paths, and materially different normal input shapes.
   - `edgeCases`: at least 5 cases derived from the verified constraints,
     including applicable boundaries, duplicates, signs/zeros, ordering,
     mutation, degenerate shapes, and adversarial arrangements.
   - Target 10–20 total deterministic cases. Do not pad counts with duplicates
     or cosmetic variations; every case name must state the behavior it probes.
4. Independently derive expected values. Add a one-sentence `rationale` when the
   case name alone does not explain the invariant, boundary, or likely bug. The
   runner shows this detail only on failure. A generator may scaffold the matrix,
   but must not fabricate semantic inputs or expected outputs without a trusted
   oracle or a manual proof.
5. Keep the README scannable: prompt, constraints, categorized examples,
   performance scale, and commands. Retain each example's input and expected
   output as compact nested bullets, but do not render proof paragraphs.
   Regenerate the README after case changes.
6. Run the reference audit when upstream is available, plus `bun run typecheck`,
   `bun lite <id>`, `bun hard <id>`, and `bun full <id>` when performance is
   reviewed.
7. Run `bun promote <id-or-slug>` only after review succeeds. Never move the
   directory manually or mark an empty suite reviewed.

For generators or bulk transformations, update templates and generated artifacts,
then verify architecture invariants. Report reviewed and pending coverage
separately.

## Track and report test-depth coverage

Treat executable test counts as the source of truth; do not maintain a separate
handwritten list of completed problems.

1. Run `bun run audit:test-depth` to report every reviewed problem, its obvious
   and edge-case counts, overall coverage, and coverage by difficulty.
2. Run `bun run audit:test-depth --write` after changing test suites or promoting
   a problem. This regenerates `docs/test-depth-report.md` with links to every
   affected `solution.ts` and `tests.test.ts` file.
3. A problem is compliant only when both suites contain at least 5 meaningful,
   independently verified cases. A directory location or `reviewedTests` flag
   alone does not imply the depth treatment was applied.
4. In the final response, report the compliant/total count, the difficulty
   breakdown, and every remaining noncompliant problem ID.

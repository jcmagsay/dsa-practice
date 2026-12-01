# DSA interview practice (TypeScript)

A TypeScript/Bun practice workspace inspired by Josh Crozier's MIT-licensed
[leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript) catalog.
The upstream answers are intentionally **not** included.

Reviewed exercises live under `solutions/easy`, `solutions/medium`, and
`solutions/hard`. Every problem has its own directory:

```text
solutions/easy/0001-two-sum/
├── README.md      # prompt, constraints, examples, and run command
├── solution.ts    # the only file you edit
└── tests.test.ts  # obvious and edge/outlier cases
```

All incomplete exercises live under `no-tests/` using the same directory
structure. After types, constraints, both suites, and the README coverage summary are reviewed,
`bun promote <id-or-slug>` moves the problem into `solutions/` and updates the
catalog.

Every problem is a self-registering `DsaSolution` with one `solve` function and
two layers of tests:

- `obvious`: representative examples and normal happy-path inputs.
- `edgeCases`: boundaries, outliers, duplicate values, empty/minimal inputs, and
  other non-obvious scenarios relevant to that problem.

The solution initially throws `NotImplementedError`. Replace its body without
changing the typed signature. Every file follows the same reading order:
problem prompt, input/output types, a clearly marked `YOUR SOLUTION` block, and
test configuration. You normally only edit inside that marked block.

Each TypeScript exercise also has an adjacent Markdown guide with a cleaner reading
view, input constraints, links to the source problem and implementation, and the
exact command needed to run it. A warning is shown when constraints have not yet
been independently verified; missing bounds are never guessed.

## Work on one problem

```bash
bun install
bun run list:practice
```

Choose a problem, open its `README.md`, then edit only the marked `YOUR SOLUTION`
block in its adjacent `solution.ts`. For example:

```bash
bun full two-sum
```

That runs every correctness and performance layer against the single `solve`
implementation. During development, each confidence level can be selected:

```bash
bun lite two-sum  # obvious correctness cases
bun hard two-sum  # obvious + edge/outlier correctness cases
bun perf two-sum  # performance only
bun full two-sum  # hard + performance
```

The problem can also be selected by numeric ID:

```bash
bun lite 1
bun hard 1
bun perf 1
bun full 1
```

An unimplemented solution is shown as pending (`○`). A wrong answer or unexpected
exception is shown as a failure (`✗`) and exits non-zero.

When a reviewed problem has an advanced performance contract, `bun perf`
runs its constraint-scale case in an isolated process with a hard deadline. The
case must also validate correctness:

```bash
bun perf two-sum
bun run perf:list
bun run perf:list --write
```

The write variant refreshes the tracked
[performance coverage report](./docs/performance-report.md).

Useful repository-wide checks:

```bash
bun run typecheck
bun run check:practice
bun run audit:test-depth
bun run audit:test-depth --write
bun run verify:reviewed /path/to/leetcode-javascript
```

The depth audit reports compliance overall and by difficulty. Its `--write`
variant refreshes the tracked [file-level coverage report](./docs/test-depth-report.md)
with links to every reviewed solution and test file.

To work through `no-tests/` in bounded daily batches, create or resume the active
[migration batch](./docs/migration-batch.md):

```bash
bun run migration:batch
bun run migration:batch --new --count 3
```

The command refuses to replace an unfinished batch and caps a batch at 10
problems. The default is 3.

A pending implementation is reported with `○` and does not fail the command. A
wrong answer or unexpected exception reports `✗` and exits non-zero.

The registry can find a problem by number, exact slug, or exact title. Tests use
fresh structured clones of inputs, and a problem may define `normalize` when its
answer ordering is intentionally flexible (see Group Anagrams).

## Organization and coverage

All 2,786 solution files currently present in the upstream repository are
represented as blank TypeScript exercises: 686 easy, 1,503 medium, and 597 hard.
`bun run list` labels each entry as either `tested` or `scaffold`.

The main `solutions/` tree contains only exercises whose tests have been reviewed.
Use `bun run list:practice` to see this set. The `no-tests/` tree contains every
remaining scaffold, including interview-track problems still awaiting review.

The first 24 problems in the review program have hand-reviewed types and at least
5 obvious plus 5 edge/outlier cases each. The
other 2,762 files retain the upstream problem prompt but intentionally use
`unknown[]` arguments and empty test suites until reviewed. This avoids pretending
that mechanically generated edge cases are trustworthy. They are independently
runnable and ready to refine as you work through them.

`verify:reviewed` independently executes every reviewed assertion against the
MIT-licensed upstream implementation. This catches incorrect expected values,
normalization mistakes, and cases the reference implementation cannot execute.

To refresh the catalog from a newer upstream checkout:

```bash
bun run import:upstream /path/to/leetcode-javascript
```

Problem descriptions and constraints are linked to LeetCode from each file.
Upstream attribution: Copyright (c) 2019 Josh Crozier. See
[`UPSTREAM_LICENSE.md`](./UPSTREAM_LICENSE.md).

## Agent contributors

Repository-aware coding agents should begin with [`AGENTS.md`](./AGENTS.md).
Detailed layout, problem-authoring, and testing contracts live in
[`docs/specs`](./docs/specs/README.md). A repo-local `dsa-practice` skill is
available under `.agents/skills` for Codex-compatible agents.

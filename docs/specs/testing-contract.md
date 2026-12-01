# Testing contract

## One implementation, two confidence layers

Both suites execute the same `solve` implementation.

### Obvious cases

The `obvious` suite establishes the basic contract with at least 5 representative
inputs. Include every canonical example and materially different ordinary input
shapes. It is not a separate brute-force implementation.

```bash
bun lite <id-or-slug>
```

### Edge and outlier cases

The `edgeCases` suite covers non-obvious behavior derived from actual constraints:
minimum/maximum shapes, empty inputs when allowed, duplicates, negative values,
overflow, mutation, flexible ordering, disconnected structures, or adversarial
arrangements. It contains at least 5 cases.

```bash
bun hard <id-or-slug>
```

## Accuracy requirements

- Independently reason about expected values or check them with a trustworthy
  oracle. Passing the copied upstream implementation is corroboration, not proof.
- Clone mutable inputs before every case.
- Use `expectedAlternatives` alongside `expected` when a case permits multiple
  distinct return values. List only valid results for that input.
- Use `normalize` only when the prompt permits equivalent output orders or
  representations. It must not hide incorrect content.
- Keep constraints and README examples synchronized with reviewed cases.
- Mirror inputs and expectations in the README as compact categorized bullets.
  Keep long rationales out of that reading surface. Add a concise case rationale
  when its name does not communicate the invariant, boundary, or bug pattern;
  failure output displays it with the input, expected value, and received value.
- Empty suites remain pending and must not appear as reviewed coverage.
- A reviewed problem targets 10–20 deterministic assertions across both suites,
  with at least 5 in each. Each case must probe a distinct behavior; repeated
  values or cosmetic permutations do not count as meaningful depth.
- Prefer small inputs whose expected result can be manually proved. Add a
  constraint-scale case only when it checks complexity, recursion depth, or
  another behavior that small cases cannot expose.
- Generated or randomized cases require a trustworthy independent oracle and a
  fixed seed. Never use the candidate's `solve` function to generate expectations.

## Runner behavior

- `NotImplementedError` reports pending work without failing the command.
- A wrong result or unexpected exception exits non-zero.
- Cases are numbered within each problem across both suites. Each case shows its
  inputs and expected value below the case name. Failures also show the received
  value or thrown error. Use optional `argumentNames` in the test registration
  to label parameters. The runner uses positional labels by default.
- `lite` selects `obvious`; it is the quick, readable first pass.
- `hard` selects both `obvious` and `edgeCases`. "Hard" refers to test depth,
  not a separate candidate implementation.
- `perf` runs only the performance contract.
- `full` runs `hard` followed by `perf` and fails if either layer fails.

## Coverage reporting

`bun run audit:test-depth` computes compliance directly from registered test
suites. `bun run audit:test-depth --write` also regenerates the tracked
`docs/test-depth-report.md` inventory with file links. Regenerate it whenever
reviewed suites change; never update its completion statuses by hand.

## Performance contracts

Performance checks are optional, problem-specific third-layer tests stored in
`performance.test.ts`. Run one with `bun perf <id-or-slug>` and inspect
coverage with `bun run perf:list`. Regenerate the tracked file inventory with
`bun run perf:list --write` after contracts change.

Each case must validate correctness as well as elapsed time, use a deterministic
constraint-valid adversarial input, document expected Big O, and run in an
isolated process with a hard timeout. Calibrate deadlines generously on the
target development environment. A single wall-clock result is a regression
signal, not mathematical proof of asymptotic complexity; use multiple input
scales when distinguishing nearby complexity classes requires growth evidence.
When the input-size ratio is known, report the empirical exponent derived from
the runtime ratio and label it as an estimate. Prefer this to tuning a narrow
absolute deadline around one candidate implementation.

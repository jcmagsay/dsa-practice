# Testing contract

## One implementation, two confidence layers

Both suites execute the same `solve` implementation.

### Obvious cases

The `obvious` suite establishes the basic contract with at least 5 representative
inputs. Include every canonical example and materially different ordinary input
shapes. It is not a separate brute-force implementation.

```bash
bun brutecheck <id-or-slug>
```

### Edge and outlier cases

The `edgeCases` suite covers non-obvious behavior derived from actual constraints:
minimum/maximum shapes, empty inputs when allowed, duplicates, negative values,
overflow, mutation, flexible ordering, disconnected structures, or adversarial
arrangements. It contains at least 5 cases.

```bash
bun fullcheck <id-or-slug>
```

## Accuracy requirements

- Independently reason about expected values or check them with a trustworthy
  oracle. Passing the copied upstream implementation is corroboration, not proof.
- Clone mutable inputs before every case.
- Use `normalize` only when the prompt permits equivalent output orders or
  representations. It must not hide incorrect content.
- Keep constraints and README examples synchronized with reviewed cases.
- Give every rendered example a derivation that connects its specific inputs to
  its expected output. Prefer formulas and concrete witnesses where applicable.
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
- `brutecheck` selects `obvious`; its name describes first-pass checking, not a
  second implementation.
- `fullcheck` selects both `obvious` and `edgeCases`.

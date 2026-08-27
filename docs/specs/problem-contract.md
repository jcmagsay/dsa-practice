# Problem directory contract

## README.md

The guide is the primary reading surface while practicing. It contains:

1. Problem number, title, difficulty, and useful links.
2. A readable problem statement.
3. Verified input constraints, or an explicit unverified warning.
4. Example arguments and outputs sourced from reviewed cases, followed by a
   concrete derivation or proof connecting each input to its expected output.
5. `bun lite <id>`, `bun hard <id>`, `bun perf <id>`, and `bun full <id>`
   commands when performance is reviewed.

Do not invent missing constraints or examples. An explanation must show the
relevant arithmetic, invariant, witness, recurrence, traversal, or exhaustive
argument; merely restating the expected output is insufficient. Regenerate
Markdown after reviewed test data changes so documentation and executable cases
stay synchronized.

## solution.ts

This is the only file an interview candidate normally edits. It contains the
preserved prompt, imports required by the signature, exported argument/result
types used by tests, and one `solve` function inside the marked solution block.

Prefer a readable signature:

```ts
export const solve = (nums: number[], target: number): number[] => {
  throw new NotImplementedError();
};
```

Do not use tuple-rest destructuring such as `(...[nums, target]: Args)`. For an
unreviewed scaffold, retain meaningful names and use `unknown` until types are
verified. Do not put cases, expected values, normalizers, registry calls, or
reference solutions in this file.

## tests.test.ts

This file owns `DsaSolution` registration, test cases, fixtures, and output
normalization. It imports `solve` and exported types from `solution.ts`. Assertion
helpers for lists, trees, graphs, or stateful inputs belong here.

## Promotion

Develop an incomplete problem in `no-tests/`. Verify its types, constraints,
obvious suite, edge/outlier suite, expected values, and README proof support, then
run:

```bash
bun promote <id-or-slug>
```

Promotion requires at least 5 meaningful cases in each suite and moves the
directory into the matching `solutions/<difficulty>` folder. This mechanical
check does not replace human review or reference verification.

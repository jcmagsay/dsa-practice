# Problem directory contract

## README.md

The guide is the primary reading surface while practicing. It contains:

1. Problem number, title, difficulty, and useful links.
2. A readable problem statement.
3. Verified input constraints, or an explicit unverified warning.
4. A scannable, categorized list of lite, hard, and performance examples. Every
   correctness example retains its input and expected output as compact nested
   bullets; omit long proof paragraphs.
5. `bun lite <id>`, `bun hard <id>`, `bun perf <id>`, and `bun full <id>`
   commands when performance is reviewed.

Keep the executable source of inputs and expected outputs in `tests.test.ts` and
mirror them compactly in the README. Put a concise `rationale` on cases whose
purpose is not already clear from the name; the runner prints it only when the
case fails. Regenerate Markdown after reviewed test data changes.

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
Case rationales explain the invariant, boundary, or bug pattern being checked;
they are debugging output, not README prose.

## Promotion

Develop an incomplete problem in `no-tests/`. Verify its types, constraints,
obvious suite, edge/outlier suite, expected values, and README coverage summary, then
run:

```bash
bun promote <id-or-slug>
```

Promotion requires at least 5 meaningful cases in each suite and moves the
directory into the matching `solutions/<difficulty>` folder. This mechanical
check does not replace human review or reference verification.

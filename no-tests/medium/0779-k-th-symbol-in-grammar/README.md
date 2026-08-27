# 779. K-th Symbol in Grammar

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/k-th-symbol-in-grammar/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We build a table of n rows (1-indexed). We start by writing 0 in the 1st row. Now in every
subsequent row, we look at the previous row and replace each occurrence of 0 with 01, and
each occurrence of 1 with 10.

- For example, for n = 3, the 1st row is 0, the 2nd row is 01, and the 3rd row is 0110.

Given two integer n and k, return the kth (1-indexed) symbol in the nth row of a table of n rows.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 779
bun fullcheck 779
```

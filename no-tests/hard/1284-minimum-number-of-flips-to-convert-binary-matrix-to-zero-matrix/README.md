# 1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a m x n binary matrix mat. In one step, you can choose one cell and flip it and all the
four neighbors of it if they exist (Flip is changing 1 to 0 and 0 to 1). A pair of cells are
called neighbors if they share one edge.

Return the minimum number of steps required to convert mat to a zero matrix or -1 if you cannot.

A binary matrix is a matrix with all cells equal to 0 or 1 only.

A zero matrix is a matrix with all cells equal to 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1284
bun fullcheck 1284
```

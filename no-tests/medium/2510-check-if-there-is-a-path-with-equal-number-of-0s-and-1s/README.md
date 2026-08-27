# 2510. Check if There is a Path With Equal Number of 0's And 1's

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed m x n binary matrix grid. You can move from a cell (row, col) to
any of the cells (row + 1, col) or (row, col + 1).

Return true if there is a path from (0, 0) to (m - 1, n - 1) that visits an equal number
of 0's and 1's. Otherwise return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2510
bun fullcheck 2510
```

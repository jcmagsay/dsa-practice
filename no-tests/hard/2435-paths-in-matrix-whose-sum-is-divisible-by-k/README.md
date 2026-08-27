# 2435. Paths in Matrix Whose Sum Is Divisible by K

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed m x n integer matrix grid and an integer k. You are currently at
position (0, 0) and you want to reach position (m - 1, n - 1) moving only down or right.

Return the number of paths where the sum of the elements on the path is divisible by k.
Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2435
bun fullcheck 2435
```

# 2661. First Completely Painted Row or Column

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/first-completely-painted-row-or-column/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array arr, and an m x n integer matrix mat. arr and mat
both contain all the integers in the range [1, m * n].

Go through each index i in arr starting from index 0 and paint the cell in mat containing
the integer arr[i].

Return the smallest index i at which either a row or a column will be completely painted
in mat.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2661
bun fullcheck 2661
```

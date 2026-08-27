# 2397. Maximum Rows Covered by Columns

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-rows-covered-by-columns/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n binary matrix matrix and an integer numSelect.

Your goal is to select exactly numSelect distinct columns from matrix such that you cover
as many rows as possible.

A row is considered covered if all the 1's in that row are also part of a column that you
have selected. If a row does not have any 1s, it is also considered covered.

More formally, let us consider selected = {c1, c2, ...., cnumSelect} as the set of columns
selected by you. A row i is covered by selected if:

- For each cell where matrix[i][j] == 1, the column j is in selected.
- Or, no cell in row i has a value of 1.

Return the maximum number of rows that can be covered by a set of numSelect columns.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2397
bun fullcheck 2397
```

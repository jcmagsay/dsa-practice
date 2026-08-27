# 2536. Increment Submatrices by One

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/increment-submatrices-by-one/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n, indicating that we initially have an n x n 0-indexed integer
matrix mat filled with zeroes.

You are also given a 2D integer array query. For each query[i] = [row1i, col1i, row2i, col2i],
you should do the following operation:

- Add 1 to every element in the submatrix with the top left corner (row1i, col1i) and the bottom
  right corner (row2i, col2i). That is, add 1 to mat[x][y] for all row1i <= x <= row2i and
  col1i <= y <= col2i.

Return the matrix mat after performing every query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2536
bun fullcheck 2536
```

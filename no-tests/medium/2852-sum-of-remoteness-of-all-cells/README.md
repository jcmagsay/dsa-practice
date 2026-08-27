# 2852. Sum of Remoteness of All Cells

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-remoteness-of-all-cells/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed matrix grid of order n * n. Each cell in this matrix has a
value grid[i][j], which is either a positive integer or -1 representing a blocked cell.

You can move from a non-blocked cell to any non-blocked cell that shares an edge.

For any cell (i, j), we represent its remoteness as R[i][j] which is defined as the following:

- If the cell (i, j) is a non-blocked cell, R[i][j] is the sum of the values grid[x][y] such
  that there is no path from the non-blocked cell (x, y) to the cell (i, j).
- For blocked cells, R[i][j] == 0.

Return the sum of R[i][j] over all cells.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2852
bun fullcheck 2852
```

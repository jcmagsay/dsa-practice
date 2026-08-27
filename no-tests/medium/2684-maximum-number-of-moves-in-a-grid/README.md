# 2684. Maximum Number of Moves in a Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed m x n matrix grid consisting of positive integers.

You can start at any cell in the first column of the matrix, and traverse the grid in the
following way:

- From a cell (row, col), you can move to any of the cells: (row - 1, col + 1), (row, col + 1)
  and (row + 1, col + 1) such that the value of the cell you move to, should be strictly bigger
  than the value of the current cell.

Return the maximum number of moves that you can perform.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2684
bun fullcheck 2684
```

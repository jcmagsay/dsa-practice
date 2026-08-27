# 1020. Number of Enclaves

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-enclaves/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n binary matrix grid, where 0 represents a sea cell and 1 represents
a land cell.

A move consists of walking from one land cell to another adjacent (4-directionally) land cell
or walking off the boundary of the grid.

Return the number of land cells in grid for which we cannot walk off the boundary of the grid
in any number of moves.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1020
bun fullcheck 1020
```

# 2328. Number of Increasing Paths in a Grid

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix grid, where you can move from a cell to any adjacent
cell in all 4 directions.

Return the number of strictly increasing paths in the grid such that you can start from any
cell and end at any cell. Since the answer may be very large, return it modulo 109 + 7.

Two paths are considered different if they do not have exactly the same sequence of visited
cells.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2328
bun fullcheck 2328
```

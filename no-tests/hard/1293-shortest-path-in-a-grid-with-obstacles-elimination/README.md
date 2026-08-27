# 1293. Shortest Path in a Grid with Obstacles Elimination

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix grid where each cell is either 0 (empty) or 1 (obstacle).
You can move up, down, left, or right from and to an empty cell in one step.

Return the minimum number of steps to walk from the upper left corner (0, 0) to the lower right
corner (m - 1, n - 1) given that you can eliminate at most k obstacles. If it is not possible to
find such walk return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1293
bun fullcheck 1293
```

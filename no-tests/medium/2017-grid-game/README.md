# 2017. Grid Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/grid-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D array grid of size 2 x n, where grid[r][c] represents the number
of points at position (r, c) on the matrix. Two robots are playing a game on this matrix.

Both robots initially start at (0, 0) and want to reach (1, n-1). Each robot may only move
to the right ((r, c) to (r, c + 1)) or down ((r, c) to (r + 1, c)).

At the start of the game, the first robot moves from (0, 0) to (1, n-1), collecting all the
points from the cells on its path. For all cells (r, c) traversed on the path, grid[r][c] is
set to 0. Then, the second robot moves from (0, 0) to (1, n-1), collecting the points on its
path. Note that their paths may intersect with one another.

The first robot wants to minimize the number of points collected by the second robot. In
contrast, the second robot wants to maximize the number of points it collects. If both
robots play optimally, return the number of points collected by the second robot.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2017
bun fullcheck 2017
```

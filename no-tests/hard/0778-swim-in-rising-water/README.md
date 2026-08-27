# 778. Swim in Rising Water

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/swim-in-rising-water/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an n x n integer matrix grid where each value grid[i][j] represents the elevation
at that point (i, j).

The rain starts to fall. At time t, the depth of the water everywhere is t. You can swim from
a square to another 4-directionally adjacent square if and only if the elevation of both squares
individually are at most t. You can swim infinite distances in zero time. Of course, you must
stay within the boundaries of the grid during your swim.

Return the least time until you can reach the bottom right square (n - 1, n - 1) if you start
at the top left square (0, 0).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 778
bun fullcheck 778
```

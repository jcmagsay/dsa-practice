# 2257. Count Unguarded Cells in the Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers m and n representing a 0-indexed m x n grid. You are also given two
2D integer arrays guards and walls where guards[i] = [rowi, coli] and walls[j] = [rowj, colj]
represent the positions of the ith guard and jth wall respectively.

A guard can see every cell in the four cardinal directions (north, east, south, or west) starting
from their position unless obstructed by a wall or another guard. A cell is guarded if there is
at least one guard that can see it.

Return the number of unoccupied cells that are not guarded.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2257
bun fullcheck 2257
```

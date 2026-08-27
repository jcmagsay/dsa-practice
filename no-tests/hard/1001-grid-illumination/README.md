# 1001. Grid Illumination

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/grid-illumination/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a 2D grid of size n x n where each cell of this grid has a lamp that is initially
turned off.

You are given a 2D array of lamp positions lamps, where lamps[i] = [rowi, coli] indicates that
the lamp at grid[rowi][coli] is turned on. Even if the same lamp is listed more than once, it
is turned on.

When a lamp is turned on, it illuminates its cell and all other cells in the same row, column,
or diagonal.

You are also given another 2D array queries, where queries[j] = [rowj, colj]. For the jth query,
determine whether grid[rowj][colj] is illuminated or not. After answering the jth query, turn off
the lamp at grid[rowj][colj] and its 8 adjacent lamps if they exist. A lamp is adjacent if its
cell shares either a side or corner with grid[rowj][colj].

Return an array of integers ans, where ans[j] should be 1 if the cell in the jth query was
illuminated, or 0 if the lamp was not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1001
bun fullcheck 1001
```

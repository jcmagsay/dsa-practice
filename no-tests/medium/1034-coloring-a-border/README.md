# 1034. Coloring A Border

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/coloring-a-border/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix grid, and three integers row, col, and color. Each value
in the grid represents the color of the grid square at that location.

Two squares are called adjacent if they are next to each other in any of the 4 directions.

Two squares belong to the same connected component if they have the same color and they are
adjacent.

The border of a connected component is all the squares in the connected component that are
either adjacent to (at least) a square not in the component, or on the boundary of the grid
(the first or last row or column).

You should color the border of the connected component that contains the square grid[row][col]
with color.

Return the final grid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1034
bun fullcheck 1034
```

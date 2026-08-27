# 885. Spiral Matrix III

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/spiral-matrix-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You start at the cell (rStart, cStart) of an rows x cols grid facing east. The northwest corner
is at the first row and column in the grid, and the southeast corner is at the last row and
column.

You will walk in a clockwise spiral shape to visit every position in this grid. Whenever you
move outside the grid's boundary, we continue our walk outside the grid (but may return to the
grid boundary later.). Eventually, we reach all rows * cols spaces of the grid.

Return an array of coordinates representing the positions of the grid in the order you visited
them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 885
bun fullcheck 885
```

# 1030. Matrix Cells in Distance Order

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/matrix-cells-in-distance-order/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given four integers row, cols, rCenter, and cCenter. There is a rows x cols matrix and
you are on the cell with the coordinates (rCenter, cCenter).

Return the coordinates of all cells in the matrix, sorted by their distance from (rCenter,
cCenter) from the smallest distance to the largest distance. You may return the answer in any
order that satisfies this condition.

The distance between two cells (r1, c1) and (r2, c2) is |r1 - r2| + |c1 - c2|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1030
bun fullcheck 1030
```

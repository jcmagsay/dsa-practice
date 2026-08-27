# 1411. Number of Ways to Paint N × 3 Grid

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a grid of size n x 3 and you want to paint each cell of the grid with exactly one of
the three colors: Red, Yellow, or Green while making sure that no two adjacent cells have the
same color (i.e., no two cells that share vertical or horizontal sides have the same color).

Given n the number of rows of the grid, return the number of ways you can paint this grid.
As the answer may grow large, the answer must be computed modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1411
bun fullcheck 1411
```

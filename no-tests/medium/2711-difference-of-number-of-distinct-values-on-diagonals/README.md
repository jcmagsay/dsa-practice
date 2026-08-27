# 2711. Difference of Number of Distinct Values on Diagonals

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 2D grid of size m x n, you should find the matrix answer of size m x n.

The cell answer[r][c] is calculated by looking at the diagonal values of the cell grid[r][c]:

- Let leftAbove[r][c] be the number of distinct values on the diagonal to the left and above
  the cell grid[r][c] not including the cell grid[r][c] itself.
- Let rightBelow[r][c] be the number of distinct values on the diagonal to the right and below
  the cell grid[r][c], not including the cell grid[r][c] itself.
- Then answer[r][c] = |leftAbove[r][c] - rightBelow[r][c]|.

A matrix diagonal is a diagonal line of cells starting from some cell in either the topmost
row or leftmost column and going in the bottom-right direction until the end of the matrix
is reached.

- For example, in the below diagram the diagonal is highlighted using the cell with indices
  (2, 3) colored gray:
  - Red-colored cells are left and above the cell.
  - Blue-colored cells are right and below the cell.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2711
bun fullcheck 2711
```

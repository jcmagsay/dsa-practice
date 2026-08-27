# 1536. Minimum Swaps to Arrange a Binary Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an n x n binary grid, in one step you can choose two adjacent rows of the grid and
swap them.

A grid is said to be valid if all the cells above the main diagonal are zeros.

Return the minimum number of steps needed to make the grid valid, or -1 if the grid cannot
be valid.

The main diagonal of a grid is the diagonal that starts at cell (1, 1) and ends at cell (n, n).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1536
bun fullcheck 1536
```

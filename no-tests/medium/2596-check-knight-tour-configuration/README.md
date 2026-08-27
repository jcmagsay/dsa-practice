# 2596. Check Knight Tour Configuration

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-knight-tour-configuration/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a knight on an n x n chessboard. In a valid configuration, the knight starts at the
top-left cell of the board and visits every cell on the board exactly once.

You are given an n x n integer matrix grid consisting of distinct integers from the range
[0, n * n - 1] where grid[row][col] indicates that the cell (row, col) is the grid[row][col]th
cell that the knight visited. The moves are 0-indexed.

Return true if grid represents a valid configuration of the knight's movements or false
otherwise.

Note that a valid knight move consists of moving two squares vertically and one square
horizontally, or two squares horizontally and one square vertically. The figure below
illustrates all the possible eight moves of a knight from some cell.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2596
bun fullcheck 2596
```

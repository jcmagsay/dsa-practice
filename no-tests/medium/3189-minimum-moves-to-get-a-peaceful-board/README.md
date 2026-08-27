# 3189. Minimum Moves to Get a Peaceful Board

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 2D array rooks of length n, where rooks[i] = [xi, yi] indicates the position of a
rook on an n x n chess board. Your task is to move the rooks 1 cell at a time vertically
or horizontally (to an adjacent cell) such that the board becomes peaceful.

A board is peaceful if there is exactly one rook in each row and each column.

Return the minimum number of moves required to get a peaceful board.

Note that at no point can there be two rooks in the same cell.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3189
bun fullcheck 3189
```

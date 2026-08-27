# 688. Knight Probability in Chessboard

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/knight-probability-in-chessboard/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

On an n x n chessboard, a knight starts at the cell (row, column) and attempts to make exactly
k moves. The rows and columns are 0-indexed, so the top-left cell is (0, 0), and the bottom-right
cell is (n - 1, n - 1).

A chess knight has eight possible moves it can make, as illustrated below. Each move is two cells
in a cardinal direction, then one cell in an orthogonal direction.

Each time the knight is to move, it chooses one of eight possible moves uniformly at random
(even if the piece would go off the chessboard) and moves there.

The knight continues moving until it has made exactly k moves or has moved off the chessboard.

Return the probability that the knight remains on the board after it has stopped moving.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 688
bun fullcheck 688
```

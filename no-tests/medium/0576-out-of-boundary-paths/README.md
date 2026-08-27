# 576. Out of Boundary Paths

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/out-of-boundary-paths/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an m x n grid with a ball. The ball is initially at the position [startRow,
startColumn]. You are allowed to move the ball to one of the four adjacent cells in
the grid (possibly out of the grid crossing the grid boundary). You can apply at most
maxMove moves to the ball.

Given the five integers m, n, maxMove, startRow, startColumn, return the number of
paths to move the ball out of the grid boundary. Since the answer can be very large,
return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 576
bun fullcheck 576
```

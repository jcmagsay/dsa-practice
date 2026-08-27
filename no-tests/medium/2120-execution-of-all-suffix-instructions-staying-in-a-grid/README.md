# 2120. Execution of All Suffix Instructions Staying in a Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an n x n grid, with the top-left cell at (0, 0) and the bottom-right cell at
(n - 1, n - 1). You are given the integer n and an integer array startPos where
startPos = [startrow, startcol] indicates that a robot is initially at cell (startrow, startcol).

You are also given a 0-indexed string s of length m where s[i] is the ith instruction for the
robot: 'L' (move left), 'R' (move right), 'U' (move up), and 'D' (move down).

The robot can begin executing from any ith instruction in s. It executes the instructions one
by one towards the end of s but it stops if either of these conditions is met:

- The next instruction will move the robot off the grid.
- There are no more instructions left to execute.

Return an array answer of length m where answer[i] is the number of instructions the robot can
execute if the robot begins executing from the ith instruction in s.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2120
bun fullcheck 2120
```

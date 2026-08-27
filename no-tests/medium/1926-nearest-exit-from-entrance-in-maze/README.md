# 1926. Nearest Exit from Entrance in Maze

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n matrix maze (0-indexed) with empty cells (represented as '.') and
walls (represented as '+'). You are also given the entrance of the maze, where entrance
= [entrancerow, entrancecol] denotes the row and column of the cell you are initially
standing at.

In one step, you can move one cell up, down, left, or right. You cannot step into a cell
with a wall, and you cannot step outside the maze. Your goal is to find the nearest exit
from the entrance. An exit is defined as an empty cell that is at the border of the maze.
The entrance does not count as an exit.

Return the number of steps in the shortest path from the entrance to the nearest exit,
or -1 if no such path exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1926
bun fullcheck 1926
```

# 2087. Minimum Cost Homecoming of a Robot in a Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an m x n grid, where (0, 0) is the top-left cell and (m - 1, n - 1) is the bottom-right
cell. You are given an integer array startPos where startPos = [startrow, startcol] indicates
that initially, a robot is at the cell (startrow, startcol). You are also given an integer array
homePos where homePos = [homerow, homecol] indicates that its home is at the cell (homerow,
homecol).

The robot needs to go to its home. It can move one cell in four directions: left, right, up,
or down, and it can not move outside the boundary. Every move incurs some cost. You are further
given two 0-indexed integer arrays: rowCosts of length m and colCosts of length n.

- If the robot moves up or down into a cell whose row is r, then this move costs rowCosts[r].
- If the robot moves left or right into a cell whose column is c, then this move costs
  colCosts[c].

Return the minimum total cost for this robot to return home.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2087
bun fullcheck 2087
```

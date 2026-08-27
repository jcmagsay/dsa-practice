# 3342. Find Minimum Time to Reach Last Room II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a dungeon with n x m rooms arranged as a grid.

You are given a 2D array moveTime of size n x m, where moveTime[i][j] represents the minimum
time in seconds when you can start moving to that room. You start from the room (0, 0) at
time t = 0 and can move to an adjacent room. Moving between adjacent rooms takes one
second for one move and two seconds for the next, alternating between the two.

Return the minimum time to reach the room (n - 1, m - 1).

Two rooms are adjacent if they share a common wall, either horizontally or vertically.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3342
bun fullcheck 3342
```

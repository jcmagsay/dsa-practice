# 505. The Maze II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/the-maze-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a ball in a maze with empty spaces (represented as 0) and walls (represented as 1).
The ball can go through the empty spaces by rolling up, down, left or right, but it won't
stop rolling until hitting a wall. When the ball stops, it could choose the next direction.

Given the m x n maze, the ball's start position and the destination, where
start = [startrow, startcol] and destination = [destinationrow, destinationcol], return
the shortest distance for the ball to stop at the destination. If the ball cannot stop
at destination, return -1.

The distance is the number of empty spaces traveled by the ball from the start position
(excluded) to the destination (included).

You may assume that the borders of the maze are all walls (see examples).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 505
bun fullcheck 505
```

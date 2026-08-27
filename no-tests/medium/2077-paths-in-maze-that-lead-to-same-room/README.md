# 2077. Paths in Maze That Lead to Same Room

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A maze consists of n rooms numbered from 1 to n, and some rooms are connected by corridors.
You are given a 2D integer array corridors where corridors[i] = [room1i, room2i] indicates
that there is a corridor connecting room1i and room2i, allowing a person in the maze to go
from room1i to room2i and vice versa.

The designer of the maze wants to know how confusing the maze is. The confusion score of
the maze is the number of different cycles of length 3.

- For example, 1 → 2 → 3 → 1 is a cycle of length 3, but 1 → 2 → 3 → 4 and
  1 → 2 → 3 → 2 → 1 are not.

Two cycles are considered to be different if one or more of the rooms visited in the first
cycle is not in the second cycle.

Return the confusion score of the maze.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2077
bun fullcheck 2077
```

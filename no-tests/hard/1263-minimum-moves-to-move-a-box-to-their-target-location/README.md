# 1263. Minimum Moves to Move a Box to Their Target Location

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A storekeeper is a game in which the player pushes boxes around in a warehouse trying to get
them to target locations.

The game is represented by an m x n grid of characters grid where each element is a wall, floor,
or box.

Your task is to move the box 'B' to the target position 'T' under the following rules:

- The character 'S' represents the player. The player can move up, down, left, right in grid if
  it is a floor (empty cell).
- The character '.' represents the floor which means a free cell to walk.
- The character '#' represents the wall which means an obstacle (impossible to walk there).
- There is only one box 'B' and one target cell 'T' in the grid.
- The box can be moved to an adjacent free cell by standing next to the box and then moving in
  the direction of the box. This is a push.
- The player cannot walk through the box.

Return the minimum number of pushes to move the box to the target. If there is no way to reach
the target, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1263
bun fullcheck 1263
```

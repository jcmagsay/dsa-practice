# 1730. Shortest Path to Get Food

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/shortest-path-to-get-food/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are starving and you want to eat food as quickly as possible. You want to find the
shortest path to arrive at any food cell.

You are given an m x n character matrix, grid, of these different types of cells:

- '_' is your location. There is exactly one '_' cell.
- '#' is a food cell. There may be multiple food cells.
- 'O' is free space, and you can travel through these cells.
- 'X' is an obstacle, and you cannot travel through these cells.

You can travel to any adjacent cell north, east, south, or west of your current location
if there is not an obstacle.

Return the length of the shortest path for you to reach any food cell. If there is no
path for you to reach food, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1730
bun fullcheck 1730
```

# 1642. Furthest Building You Can Reach

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/furthest-building-you-can-reach/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array heights representing the heights of buildings, some bricks,
and some ladders.

You start your journey from building 0 and move to the next building by possibly using
bricks or ladders.

While moving from building i to building i+1 (0-indexed):

- If the current building's height is greater than or equal to the next building's height,
  you do not need a ladder or bricks.
- If the current building's height is less than the next building's height, you can either
  use one ladder or (h[i+1] - h[i]) bricks.

Return the furthest building index (0-indexed) you can reach if you use the given ladders
and bricks optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1642
bun fullcheck 1642
```

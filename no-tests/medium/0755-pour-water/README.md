# 755. Pour Water

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/pour-water/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an elevation map represents as an integer array heights where heights[i]
representing the height of the terrain at index i. The width at each index is 1. You
are also given two integers volume and k. volume units of water will fall at index k.

Water first drops at the index k and rests on top of the highest terrain or water at
that index. Then, it flows according to the following rules:

- If the droplet would eventually fall by moving left, then move left.
- Otherwise, if the droplet would eventually fall by moving right, then move right.
- Otherwise, rise to its current position.

Here, "eventually fall" means that the droplet will eventually be at a lower level if
it moves in that direction. Also, level means the height of the terrain plus any water
in that column.

We can assume there is infinitely high terrain on the two sides out of bounds of the
array. Also, there could not be partial water being spread out evenly on more than one
grid block, and each unit of water has to be in exactly one block.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 755
bun fullcheck 755
```

# 1007. Minimum Domino Rotations For Equal Row

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a row of dominoes, tops[i] and bottoms[i] represent the top and bottom halves of the
ith domino. (A domino is a tile with two numbers from 1 to 6 - one on each half of the tile.)

We may rotate the ith domino, so that tops[i] and bottoms[i] swap values.

Return the minimum number of rotations so that all the values in tops are the same, or all
the values in bottoms are the same.

If it cannot be done, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1007
bun fullcheck 1007
```

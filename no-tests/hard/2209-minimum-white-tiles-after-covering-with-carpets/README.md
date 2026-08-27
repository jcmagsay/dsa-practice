# 2209. Minimum White Tiles After Covering With Carpets

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed binary string floor, which represents the colors of tiles on a floor:

- floor[i] = '0' denotes that the ith tile of the floor is colored black.
- On the other hand, floor[i] = '1' denotes that the ith tile of the floor is colored white.

You are also given numCarpets and carpetLen. You have numCarpets black carpets, each of length
carpetLen tiles. Cover the tiles with the given carpets such that the number of white tiles
still visible is minimum. Carpets may overlap one another.

Return the minimum number of white tiles still visible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2209
bun fullcheck 2209
```

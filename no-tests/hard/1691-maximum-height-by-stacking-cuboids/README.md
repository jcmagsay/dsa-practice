# 1691. Maximum Height by Stacking Cuboids

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given n cuboids where the dimensions of the ith cuboid is cuboids[i] = [widthi, lengthi, heighti]
(0-indexed). Choose a subset of cuboids and place them on each other.

You can place cuboid i on cuboid j if widthi <= widthj and lengthi <= lengthj and
heighti <= heightj. You can rearrange any cuboid's dimensions by rotating it to put it on
another cuboid.

Return the maximum height of the stacked cuboids.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1691
bun fullcheck 1691
```

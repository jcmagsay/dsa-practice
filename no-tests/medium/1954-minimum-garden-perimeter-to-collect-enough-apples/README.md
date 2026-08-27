# 1954. Minimum Garden Perimeter to Collect Enough Apples

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a garden represented as an infinite 2D grid, there is an apple tree planted at every
integer coordinate. The apple tree planted at an integer coordinate (i, j) has |i| + |j|
apples growing on it.

You will buy an axis-aligned square plot of land that is centered at (0, 0).

Given an integer neededApples, return the minimum perimeter of a plot such that at least
neededApples apples are inside or on the perimeter of that plot.

The value of |x| is defined as:

- x if x >= 0
- -x if x < 0

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1954
bun fullcheck 1954
```

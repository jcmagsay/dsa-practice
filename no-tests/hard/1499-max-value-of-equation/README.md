# 1499. Max Value of Equation

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/max-value-of-equation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array points containing the coordinates of points on a 2D plane,
sorted by the x-values, where points[i] = [xi, yi] such that xi < xj for all
1 <= i < j <= points.length. You are also given an integer k.

Return the maximum value of the equation yi + yj + |xi - xj| where |xi - xj| <= k
and 1 <= i < j <= points.length.

It is guaranteed that there exists at least one pair of points that satisfy the
constraint |xi - xj| <= k.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1499
bun fullcheck 1499
```

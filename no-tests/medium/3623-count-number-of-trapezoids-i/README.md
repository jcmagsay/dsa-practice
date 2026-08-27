# 3623. Count Number of Trapezoids I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-number-of-trapezoids-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array points, where points[i] = [xi, yi] represents the
coordinates of the ith point on the Cartesian plane.

A horizontal trapezoid is a convex quadrilateral with at least one pair of horizontal
sides (i.e. parallel to the x-axis). Two lines are parallel if and only if they have
the same slope.

Return the number of unique horizontal trapezoids that can be formed by choosing any
four distinct points from points.

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3623
bun fullcheck 3623
```

# 3464. Maximize the Distance Between Points on a Square

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer side, representing the edge length of a square with corners
at (0, 0), (0, side), (side, 0), and (side, side) on a Cartesian plane.

You are also given a positive integer k and a 2D integer array points, where
points[i] = [xi, yi] represents the coordinate of a point lying on the boundary of
the square.

You need to select k elements among points such that the minimum Manhattan distance
between any two points is maximized.

Return the maximum possible minimum Manhattan distance between the selected k points.

The Manhattan Distance between two cells (xi, yi) and (xj, yj) is |xi - xj| + |yi - yj|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3464
bun fullcheck 3464
```

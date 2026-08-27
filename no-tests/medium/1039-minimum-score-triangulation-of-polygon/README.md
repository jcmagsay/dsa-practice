# 1039. Minimum Score Triangulation of Polygon

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a convex n-sided polygon where each vertex has an integer value. You are given an
integer array values where values[i] is the value of the ith vertex in clockwise order.

Polygon triangulation is a process where you divide a polygon into a set of triangles and
the vertices of each triangle must also be vertices of the original polygon. Note that no
other shapes other than triangles are allowed in the division. This process will result
in n - 2 triangles.

You will triangulate the polygon. For each triangle, the weight of that triangle is the
product of the values at its vertices. The total score of the triangulation is the sum of
these weights over all n - 2 triangles.

Return the minimum possible score that you can achieve with some triangulation of the polygon.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1039
bun fullcheck 1039
```

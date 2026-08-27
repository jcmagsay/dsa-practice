# 1828. Queries on Number of Points Inside a Circle

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array points where points[i] = [xi, yi] is the coordinates of the ith
point on a 2D plane. Multiple points can have the same coordinates.

You are also given an array queries where queries[j] = [xj, yj, rj] describes a circle
centered at (xj, yj) with a radius of rj.

For each query queries[j], compute the number of points inside the jth circle. Points on
the border of the circle are considered inside.

Return an array answer, where answer[j] is the answer to the jth query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1828
bun fullcheck 1828
```

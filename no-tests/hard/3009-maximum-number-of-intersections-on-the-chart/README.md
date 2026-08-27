# 3009. Maximum Number of Intersections on the Chart

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a line chart consisting of n points connected by line segments. You are given a
1-indexed integer array y. The kth point has coordinates (k, y[k]). There are no horizontal
lines; that is, no two consecutive points have the same y-coordinate.

We can draw an infinitely long horizontal line. Return the maximum number of points of
intersection of the line with the chart.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3009
bun fullcheck 3009
```

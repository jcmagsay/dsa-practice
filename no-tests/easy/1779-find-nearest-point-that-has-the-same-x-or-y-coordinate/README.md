# 1779. Find Nearest Point That Has the Same X or Y Coordinate

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers, x and y, which represent your current location on a Cartesian
grid: (x, y). You are also given an array points where each points[i] = [ai, bi] represents
that a point exists at (ai, bi). A point is valid if it shares the same x-coordinate or the
same y-coordinate as your location.

Return the index (0-indexed) of the valid point with the smallest Manhattan distance from
your current location. If there are multiple, return the valid point with the smallest index.
If there are no valid points, return -1.

The Manhattan distance between two points (x1, y1) and (x2, y2) is abs(x1 - x2) + abs(y1 - y2).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1779
bun fullcheck 1779
```

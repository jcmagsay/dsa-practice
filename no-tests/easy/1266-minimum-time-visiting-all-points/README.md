# 1266. Minimum Time Visiting All Points

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-visiting-all-points/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

On a 2D plane, there are n points with integer coordinates points[i] = [xi, yi]. Return the
minimum time in seconds to visit all the points in the order given by points.

You can move according to these rules:

- In 1 second, you can either:
  - move vertically by one unit,
  - move horizontally by one unit, or
  - move diagonally sqrt(2) units (in other words, move one unit vertically then one unit
    horizontally in 1 second).
- You have to visit the points in the same order as they appear in the array.
- You are allowed to pass through points that appear later in the order, but these do not
  count as visits.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1266
bun fullcheck 1266
```

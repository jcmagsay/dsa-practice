# 1621. Number of Sets of K Non-Overlapping Line Segments

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given n points on a 1-D plane, where the ith point (from 0 to n-1) is at x = i, find the number
of ways we can draw exactly k non-overlapping line segments such that each segment covers two
or more points. The endpoints of each segment must have integral coordinates. The k line segments
do not have to cover all n points, and they are allowed to share endpoints.

Return the number of ways we can draw k non-overlapping line segments. Since this number can be
huge, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1621
bun fullcheck 1621
```

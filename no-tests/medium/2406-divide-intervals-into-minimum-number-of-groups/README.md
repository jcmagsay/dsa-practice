# 2406. Divide Intervals Into Minimum Number of Groups

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array intervals where intervals[i] = [lefti, righti] represents
the inclusive interval [lefti, righti].

You have to divide the intervals into one or more groups such that each interval is in
exactly one group, and no two intervals that are in the same group intersect each other.

Return the minimum number of groups you need to make.

Two intervals intersect if there is at least one common number between them. For example,
the intervals [1, 5] and [5, 8] intersect.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2406
bun fullcheck 2406
```

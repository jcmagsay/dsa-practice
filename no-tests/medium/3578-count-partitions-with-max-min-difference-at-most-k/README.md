# 3578. Count Partitions With Max-Min Difference at Most K

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums and an integer k. Your task is to partition nums
into one or more non-empty contiguous segments such that in each segment, the difference
between its maximum and minimum elements is at most k.

Return the total number of ways to partition nums under this condition.

Since the answer may be too large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3578
bun fullcheck 3578
```

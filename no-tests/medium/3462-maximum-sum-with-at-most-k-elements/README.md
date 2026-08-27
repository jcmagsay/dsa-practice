# 3462. Maximum Sum With at Most K Elements

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer matrix grid of size n x m, an integer array limits of length n, and
an integer k. The task is to find the maximum sum of at most k elements from the matrix grid
such that:

- The number of elements taken from the ith row of grid does not exceed limits[i].

Return the maximum sum.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3462
bun fullcheck 3462
```

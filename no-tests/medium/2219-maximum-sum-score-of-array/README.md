# 2219. Maximum Sum Score of Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-sum-score-of-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n.

The sum score of nums at an index i where 0 <= i < n is the maximum of:

- The sum of the first i + 1 elements of nums.
- The sum of the last n - i elements of nums.

Return the maximum sum score of nums at any index.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2219
bun fullcheck 2219
```

# 2903. Find Indices With Index and Value Difference I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums having length n, an integer indexDifference,
and an integer valueDifference.

Your task is to find two indices i and j, both in the range [0, n - 1], that satisfy the
following conditions:

- abs(i - j) >= indexDifference, and
- abs(nums[i] - nums[j]) >= valueDifference

Return an integer array answer, where answer = [i, j] if there are two such indices, and
answer = [-1, -1] otherwise. If there are multiple choices for the two indices, return
any of them.

Note: i and j may be equal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2903
bun fullcheck 2903
```

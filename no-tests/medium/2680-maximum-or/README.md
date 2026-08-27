# 2680. Maximum OR

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-or/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n and an integer k. In an operation,
you can choose an element and multiply it by 2.

Return the maximum possible value of nums[0] | nums[1] | ... | nums[n - 1] that can be obtained
after applying the operation on nums at most k times.

Note that a | b denotes the bitwise or between two integers a and b.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2680
bun fullcheck 2680
```

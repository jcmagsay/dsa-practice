# 2036. Maximum Alternating Subarray Sum

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-alternating-subarray-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A subarray of a 0-indexed integer array is a contiguous non-empty sequence of elements
within an array.

The alternating subarray sum of a subarray that ranges from index i to j (inclusive,
0 <= i <= j < nums.length) is nums[i] - nums[i+1] + nums[i+2] - ... +/- nums[j].

Given a 0-indexed integer array nums, return the maximum alternating subarray sum of
any subarray of nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2036
bun fullcheck 2036
```

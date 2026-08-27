# 1793. Maximum Score of a Good Subarray

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-score-of-a-good-subarray/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of integers nums (0-indexed) and an integer k.

The score of a subarray (i, j) is defined as min(nums[i], nums[i+1], ..., nums[j]) *
(j - i + 1). A good subarray is a subarray where i <= k <= j.

Return the maximum possible score of a good subarray.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1793
bun fullcheck 1793
```

# 1764. Form Array by Concatenating Subarrays of Another Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array groups of length n. You are also given an integer array nums.

You are asked if you can choose n disjoint subarrays from the array nums such that the ith
subarray is equal to groups[i] (0-indexed), and if i > 0, the (i-1)th subarray appears before
the ith subarray in nums (i.e. the subarrays must be in the same order as groups).

Return true if you can do this task, and false otherwise.

Note that the subarrays are disjoint if and only if there is no index k such that nums[k]
belongs to more than one subarray. A subarray is a contiguous sequence of elements within
an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1764
bun fullcheck 1764
```

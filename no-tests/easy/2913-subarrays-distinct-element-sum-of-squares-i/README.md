# 2913. Subarrays Distinct Element Sum of Squares I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums.

The distinct count of a subarray of nums is defined as:

- Let nums[i..j] be a subarray of nums consisting of all the indices from i to j such
  that 0 <= i <= j < nums.length. Then the number of distinct values in nums[i..j] is
  called the distinct count of nums[i..j].

Return the sum of the squares of distinct counts of all subarrays of nums.

A subarray is a contiguous non-empty sequence of elements within an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2913
bun fullcheck 2913
```

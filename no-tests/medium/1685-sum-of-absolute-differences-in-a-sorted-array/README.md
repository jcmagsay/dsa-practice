# 1685. Sum of Absolute Differences in a Sorted Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums sorted in non-decreasing order.

Build and return an integer array result with the same length as nums such that result[i] is
equal to the summation of absolute differences between nums[i] and all the other elements
in the array.

In other words, result[i] is equal to sum(|nums[i]-nums[j]|) where 0 <= j < nums.length
and j != i (0-indexed).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1685
bun fullcheck 1685
```

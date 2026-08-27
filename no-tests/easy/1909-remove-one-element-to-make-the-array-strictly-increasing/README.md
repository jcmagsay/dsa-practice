# 1909. Remove One Element to Make the Array Strictly Increasing

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 0-indexed integer array nums, return true if it can be made strictly increasing after
removing exactly one element, or false otherwise. If the array is already strictly increasing,
return true.

The array nums is strictly increasing if nums[i - 1] < nums[i] for each index
(1 <= i < nums.length).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1909
bun fullcheck 1909
```

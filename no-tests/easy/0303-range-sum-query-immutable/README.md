# 303. Range Sum Query - Immutable

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/range-sum-query-immutable/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums, handle multiple queries of the following type:

- Calculate the sum of the elements of nums between indices left and right inclusive
  where left <= right.

Implement the NumArray class:

- NumArray(int[] nums) Initializes the object with the integer array nums.
- int sumRange(int left, int right) Returns the sum of the elements of nums between
  indices left and right inclusive (i.e. nums[left] + nums[left + 1] + ... + nums[right]).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 303
bun fullcheck 303
```

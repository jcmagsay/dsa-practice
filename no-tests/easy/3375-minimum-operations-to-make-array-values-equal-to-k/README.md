# 3375. Minimum Operations to Make Array Values Equal to K

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums and an integer k.

An integer h is called valid if all values in the array that are strictly greater than
h are identical.

For example, if nums = [10, 8, 10, 8], a valid integer is h = 9 because all nums[i] > 9
are equal to 10, but 5 is not a valid integer.

You are allowed to perform the following operation on nums:

- Select an integer h that is valid for the current values in nums.
- For each index i where nums[i] > h, set nums[i] to h.

Return the minimum number of operations required to make every element in nums equal to k.
If it is impossible to make all elements equal to k, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3375
bun fullcheck 3375
```

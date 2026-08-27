# 1998. GCD Sort of an Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/gcd-sort-of-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums, and you can perform the following operation any
number of times on nums:

- Swap the positions of two elements nums[i] and nums[j] if gcd(nums[i], nums[j]) > 1
  where gcd(nums[i], nums[j]) is the greatest common divisor of nums[i] and nums[j].

Return true if it is possible to sort nums in non-decreasing order using the above swap
method, or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1998
bun fullcheck 1998
```

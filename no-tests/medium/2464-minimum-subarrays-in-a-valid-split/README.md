# 2464. Minimum Subarrays in a Valid Split

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums.

Splitting of an integer array nums into subarrays is valid if:

- the greatest common divisor of the first and last elements of each subarray is
  greater than 1, and
- each element of nums belongs to exactly one subarray.

Return the minimum number of subarrays in a valid subarray splitting of nums.
If a valid subarray splitting is not possible, return -1.

Note that:

- The greatest common divisor of two numbers is the largest positive integer that
  evenly divides both numbers.
- A subarray is a contiguous non-empty part of an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2464
bun fullcheck 2464
```

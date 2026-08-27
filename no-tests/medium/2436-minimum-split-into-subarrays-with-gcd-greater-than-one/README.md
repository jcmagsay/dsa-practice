# 2436. Minimum Split Into Subarrays With GCD Greater Than One

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums consisting of positive integers.

Split the array into one or more disjoint subarrays such that:

- Each element of the array belongs to exactly one subarray, and
- The GCD of the elements of each subarray is strictly greater than 1.

Return the minimum number of subarrays that can be obtained after the split.

Note that:

- The GCD of a subarray is the largest positive integer that evenly divides all the elements
  of the subarray.
- A subarray is a contiguous part of the array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2436
bun fullcheck 2436
```

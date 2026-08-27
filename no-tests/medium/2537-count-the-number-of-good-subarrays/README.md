# 2537. Count the Number of Good Subarrays

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-good-subarrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums and an integer k, return the number of good subarrays of nums.

A subarray arr is good if there are at least k pairs of indices (i, j) such that i < j
and arr[i] == arr[j].

A subarray is a contiguous non-empty sequence of elements within an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2537
bun fullcheck 2537
```

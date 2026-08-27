# 2763. Sum of Imbalance Numbers of All Subarrays

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The imbalance number of a 0-indexed integer array arr of length n is defined as the number
of indices in sarr = sorted(arr) such that:

- 0 <= i < n - 1, and
- sarr[i+1] - sarr[i] > 1

Here, sorted(arr) is the function that returns the sorted version of arr.

Given a 0-indexed integer array nums, return the sum of imbalance numbers of all its subarrays.

A subarray is a contiguous non-empty sequence of elements within an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2763
bun fullcheck 2763
```

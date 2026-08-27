# 3350. Adjacent Increasing Subarrays Detection II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array nums of n integers, your task is to find the maximum value of k for which
there exist two adjacent subarrays of length k each, such that both subarrays are strictly
increasing. Specifically, check if there are two subarrays of length k starting at indices
a and b (a < b), where:

- Both subarrays nums[a..a + k - 1] and nums[b..b + k - 1] are strictly increasing.
- The subarrays must be adjacent, meaning b = a + k.

Return the maximum possible value of k.

A subarray is a contiguous non-empty sequence of elements within an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3350
bun fullcheck 3350
```

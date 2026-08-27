# 3034. Number of Subarrays That Match a Pattern I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of size n, and a 0-indexed integer array pattern
of size m consisting of integers -1, 0, and 1.

A subarray nums[i..j] of size m + 1 is said to match the pattern if the following conditions
hold for each element pattern[k]:

- nums[i + k + 1] > nums[i + k] if pattern[k] == 1.
- nums[i + k + 1] == nums[i + k] if pattern[k] == 0.
- nums[i + k + 1] < nums[i + k] if pattern[k] == -1.

Return the count of subarrays in nums that match the pattern.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3034
bun fullcheck 3034
```

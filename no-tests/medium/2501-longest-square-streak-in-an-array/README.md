# 2501. Longest Square Streak in an Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-square-streak-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums. A subsequence of nums is called a square streak if:

- The length of the subsequence is at least 2, and
- after sorting the subsequence, each element (except the first element) is the square of
  the previous number.

Return the length of the longest square streak in nums, or return -1 if there is no square
streak.

A subsequence is an array that can be derived from another array by deleting some or no
elements without changing the order of the remaining elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2501
bun fullcheck 2501
```

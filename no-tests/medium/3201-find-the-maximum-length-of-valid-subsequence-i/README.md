# 3201. Find the Maximum Length of Valid Subsequence I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums.

A subsequence sub of nums with length x is called valid if it satisfies:

- (sub[0] + sub[1]) % 2 == (sub[1] + sub[2]) % 2 == ... == (sub[x - 2] + sub[x - 1]) % 2.

Return the length of the longest valid subsequence of nums.

A subsequence is an array that can be derived from another array by deleting some or no
elements without changing the order of the remaining elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3201
bun fullcheck 3201
```

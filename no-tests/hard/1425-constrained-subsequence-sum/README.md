# 1425. Constrained Subsequence Sum

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/constrained-subsequence-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums and an integer k, return the maximum sum of a non-empty subsequence
of that array such that for every two consecutive integers in the subsequence, nums[i] and
nums[j], where i < j, the condition j - i <= k is satisfied.

A subsequence of an array is obtained by deleting some number of elements (can be zero) from the
array, leaving the remaining elements in their original order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1425
bun fullcheck 1425
```

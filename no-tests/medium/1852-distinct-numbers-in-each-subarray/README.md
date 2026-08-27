# 1852. Distinct Numbers in Each Subarray

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/distinct-numbers-in-each-subarray/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n and an integer k. Your task is to find
the number of distinct elements in every subarray of size k within nums.

Return an array ans such that ans[i] is the count of distinct elements in
nums[i..(i + k - 1)] for each index 0 <= i < n - k.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1852
bun fullcheck 1852
```

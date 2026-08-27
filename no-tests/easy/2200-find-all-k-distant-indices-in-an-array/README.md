# 2200. Find All K-Distant Indices in an Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums and two integers key and k. A k-distant index
is an index i of nums for which there exists at least one index j such that |i - j| <= k
and nums[j] == key.

Return a list of all k-distant indices sorted in increasing order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2200
bun fullcheck 2200
```

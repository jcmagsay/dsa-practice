# 2909. Minimum Sum of Mountain Triplets II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums of integers.

A triplet of indices (i, j, k) is a mountain if:

- i < j < k
- nums[i] < nums[j] and nums[k] < nums[j]

Return the minimum possible sum of a mountain triplet of nums. If no such triplet
exists, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2909
bun fullcheck 2909
```

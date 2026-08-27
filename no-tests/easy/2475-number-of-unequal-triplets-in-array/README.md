# 2475. Number of Unequal Triplets in Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-unequal-triplets-in-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array of positive integers nums. Find the number of
triplets (i, j, k) that meet the following conditions:

- 0 <= i < j < k < nums.length
- nums[i], nums[j], and nums[k] are pairwise distinct.
  - In other words, nums[i] != nums[j], nums[i] != nums[k], and nums[j] != nums[k].

Return the number of triplets that meet the conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2475
bun fullcheck 2475
```

# 2190. Most Frequent Number Following Key In an Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. You are also given an integer key, which is
present in nums.

For every unique integer target in nums, count the number of times target immediately follows
an occurrence of key in nums. In other words, count the number of indices i such that:

- 0 <= i <= nums.length - 2,
- nums[i] == key and,
- nums[i + 1] == target.

Return the target with the maximum count. The test cases will be generated such that the target
with maximum count is unique.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2190
bun fullcheck 2190
```

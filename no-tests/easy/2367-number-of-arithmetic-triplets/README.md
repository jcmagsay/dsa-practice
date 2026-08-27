# 2367. Number of Arithmetic Triplets

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-arithmetic-triplets/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed, strictly increasing integer array nums and a positive integer diff.
A triplet (i, j, k) is an arithmetic triplet if the following conditions are met:

- i < j < k,
- nums[j] - nums[i] == diff, and
- nums[k] - nums[j] == diff.

Return the number of unique arithmetic triplets.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2367
bun fullcheck 2367
```

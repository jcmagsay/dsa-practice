# 2519. Count the Number of K-Big Indices

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-k-big-indices/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums and a positive integer k.

We call an index i k-big if the following conditions are satisfied:

- There exist at least k different indices idx1 such that idx1 < i and nums[idx1] < nums[i].
- There exist at least k different indices idx2 such that idx2 > i and nums[idx2] < nums[i].

Return the number of k-big indices.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2519
bun fullcheck 2519
```

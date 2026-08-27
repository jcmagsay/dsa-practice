# 3520. Minimum Threshold for Inversion Pairs Count

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of integers nums and an integer k.

An inversion pair with a threshold x is defined as a pair of indices (i, j) such that:

- i < j
- nums[i] > nums[j]
- The difference between the two numbers is at most x (i.e. nums[i] - nums[j] <= x).

Your task is to determine the minimum integer min_threshold such that there are at least
k inversion pairs with threshold min_threshold.

If no such integer exists, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3520
bun fullcheck 3520
```

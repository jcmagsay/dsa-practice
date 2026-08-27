# 2952. Minimum Number of Coins to be Added

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array coins, representing the values of the coins available,
and an integer target.

An integer x is obtainable if there exists a subsequence of coins that sums to x.

Return the minimum number of coins of any value that need to be added to the array so that every
integer in the range [1, target] is obtainable.

A subsequence of an array is a new non-empty array that is formed from the original array by
deleting some (possibly none) of the elements without disturbing the relative positions of the
remaining elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2952
bun fullcheck 2952
```

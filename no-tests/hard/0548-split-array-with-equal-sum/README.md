# 548. Split Array with Equal Sum

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/split-array-with-equal-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums of length n, return true if there is a triplet (i, j, k) which
satisfies the following conditions:

- 0 < i, i + 1 < j, j + 1 < k < n - 1
- The sum of subarrays (0, i - 1), (i + 1, j - 1), (j + 1, k - 1) and (k + 1, n - 1) is equal.

A subarray (l, r) represents a slice of the original array starting from the element
indexed l to the element indexed r.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 548
bun fullcheck 548
```

# 2044. Count Number of Maximum Bitwise-OR Subsets

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums, find the maximum possible bitwise OR of a subset of nums and return
the number of different non-empty subsets with the maximum bitwise OR.

An array a is a subset of an array b if a can be obtained from b by deleting some (possibly zero)
elements of b. Two subsets are considered different if the indices of the elements chosen are
different.

The bitwise OR of an array a is equal to a[0] OR a[1] OR ... OR a[a.length - 1] (0-indexed).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2044
bun fullcheck 2044
```

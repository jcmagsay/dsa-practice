# 775. Global and Local Inversions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/global-and-local-inversions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n which represents a permutation of all the
integers in the range [0, n - 1].

The number of global inversions is the number of the different pairs (i, j) where:

- 0 <= i < j < n
- nums[i] > nums[j]

The number of local inversions is the number of indices i where:

- 0 <= i < n - 1
- nums[i] > nums[i + 1]

Return true if the number of global inversions is equal to the number of local inversions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 775
bun fullcheck 775
```

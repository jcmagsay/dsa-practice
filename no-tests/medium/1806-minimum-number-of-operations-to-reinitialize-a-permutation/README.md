# 1806. Minimum Number of Operations to Reinitialize a Permutation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an even integer n. You initially have a permutation perm of size n where
perm[i] == i (0-indexed).

In one operation, you will create a new array arr, and for each i:

- If i % 2 == 0, then arr[i] = perm[i / 2].
- If i % 2 == 1, then arr[i] = perm[n / 2 + (i - 1) / 2].

You will then assign arr to perm.

Return the minimum non-zero number of operations you need to perform on perm to return the
permutation to its initial value.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1806
bun fullcheck 1806
```

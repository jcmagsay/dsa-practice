# 2784. Check if Array is Good

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-array-is-good/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums. We consider an array good if it is a permutation of
an array base[n].

base[n] = [1, 2, ..., n - 1, n, n] (in other words, it is an array of length n + 1 which
contains 1 to n - 1 exactly once, plus two occurrences of n). For example, base[1] = [1, 1]
and base[3] = [1, 2, 3, 3].

Return true if the given array is good, otherwise return false.

Note: A permutation of integers represents an arrangement of these numbers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2784
bun fullcheck 2784
```

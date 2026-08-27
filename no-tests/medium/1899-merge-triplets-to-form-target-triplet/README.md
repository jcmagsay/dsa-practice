# 1899. Merge Triplets to Form Target Triplet

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A triplet is an array of three integers. You are given a 2D integer array triplets, where
triplets[i] = [ai, bi, ci] describes the ith triplet. You are also given an integer array
target = [x, y, z] that describes the triplet you want to obtain.

To obtain target, you may apply the following operation on triplets any number of times
(possibly zero):

- Choose two indices (0-indexed) i and j (i != j) and update triplets[j] to become
  [max(ai, aj), max(bi, bj), max(ci, cj)].
  - For example, if triplets[i] = [2, 5, 3] and triplets[j] = [1, 7, 5], triplets[j] will
    be updated to [max(2, 1), max(5, 7), max(3, 5)] = [2, 7, 5].

Return true if it is possible to obtain the target triplet [x, y, z] as an element of triplets,
or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1899
bun fullcheck 1899
```

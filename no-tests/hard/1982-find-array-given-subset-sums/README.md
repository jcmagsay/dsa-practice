# 1982. Find Array Given Subset Sums

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-array-given-subset-sums/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n representing the length of an unknown array that you are trying
to recover. You are also given an array sums containing the values of all 2n subset sums of
the unknown array (in no particular order).

Return the array ans of length n representing the unknown array. If multiple answers exist,
return any of them.

An array sub is a subset of an array arr if sub can be obtained from arr by deleting some
(possibly zero or all) elements of arr. The sum of the elements in sub is one possible
subset sum of arr. The sum of an empty array is considered to be 0.

Note: Test cases are generated such that there will always be at least one correct answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1982
bun fullcheck 1982
```

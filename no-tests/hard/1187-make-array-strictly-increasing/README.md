# 1187. Make Array Strictly Increasing

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/make-array-strictly-increasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two integer arrays arr1 and arr2, return the minimum number of operations (possibly zero)
needed to make arr1 strictly increasing.

In one operation, you can choose two indices 0 <= i < arr1.length and 0 <= j < arr2.length and
do the assignment arr1[i] = arr2[j].

If there is no way to make arr1 strictly increasing, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1187
bun fullcheck 1187
```

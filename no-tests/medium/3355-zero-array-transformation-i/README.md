# 3355. Zero Array Transformation I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/zero-array-transformation-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n and a 2D array queries, where
queries[i] = [li, ri].

For each queries[i]:

- Select a subset of indices within the range [li, ri] in nums.
- Decrement the values at the selected indices by 1.

A Zero Array is an array where all elements are equal to 0.

Return true if it is possible to transform nums into a Zero Array after processing all the
queries sequentially, otherwise return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3355
bun fullcheck 3355
```

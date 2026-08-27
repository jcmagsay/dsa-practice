# 1712. Ways to Split Array Into Three Subarrays

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A split of an integer array is good if:

- The array is split into three non-empty contiguous subarrays - named left, mid, right
  respectively from left to right.
- The sum of the elements in left is less than or equal to the sum of the elements in mid,
  and the sum of the elements in mid is less than or equal to the sum of the elements in right.

Given nums, an array of non-negative integers, return the number of good ways to split nums.
As the number may be too large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1712
bun fullcheck 1712
```

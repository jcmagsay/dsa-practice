# 1818. Minimum Absolute Sum Difference

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-absolute-sum-difference/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two positive integer arrays nums1 and nums2, both of length n.

The absolute sum difference of arrays nums1 and nums2 is defined as the sum of
|nums1[i] - nums2[i]| for each 0 <= i < n (0-indexed).

You can replace at most one element of nums1 with any other element in nums1 to minimize
the absolute sum difference.

Return the minimum absolute sum difference after replacing at most one element in the
array nums1. Since the answer may be large, return it modulo 109 + 7.

|x| is defined as:

- x if x >= 0, or
- -x if x < 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1818
bun fullcheck 1818
```

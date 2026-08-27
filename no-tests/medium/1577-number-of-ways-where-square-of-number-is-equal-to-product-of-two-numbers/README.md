# 1577. Number of Ways Where Square of Number Is Equal to Product of Two Numbers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two arrays of integers nums1 and nums2, return the number of triplets formed (type 1 and
type 2) under the following rules:

- Type 1: Triplet (i, j, k) if nums1[i]2 == nums2[j] * nums2[k] where 0 <= i < nums1.length
  and 0 <= j < k < nums2.length.
- Type 2: Triplet (i, j, k) if nums2[i]2 == nums1[j] * nums1[k] where 0 <= i < nums2.length
  and 0 <= j < k < nums1.length.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1577
bun fullcheck 1577
```

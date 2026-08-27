# 2499. Minimum Total Cost to Make Arrays Unequal

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums1 and nums2, of equal length n.

In one operation, you can swap the values of any two indices of nums1. The cost of this
operation is the sum of the indices.

Find the minimum total cost of performing the given operation any number of times such
that nums1[i] != nums2[i] for all 0 <= i <= n - 1 after performing all the operations.

Return the minimum total cost such that nums1 and nums2 satisfy the above condition.
In case it is not possible, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2499
bun fullcheck 2499
```

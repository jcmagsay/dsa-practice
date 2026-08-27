# 2426. Number of Pairs Satisfying Inequality

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums1 and nums2, each of size n, and an
integer diff. Find the number of pairs (i, j) such that:

- 0 <= i < j <= n - 1 and
- nums1[i] - nums1[j] <= nums2[i] - nums2[j] + diff.

Return the number of pairs that satisfy the conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2426
bun fullcheck 2426
```

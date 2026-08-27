# 2934. Minimum Operations to Maximize Last Elements in Arrays

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays, nums1 and nums2, both having length n.

You are allowed to perform a series of operations (possibly none).

In an operation, you select an index i in the range [0, n - 1] and swap the values of
nums1[i] and nums2[i].

Your task is to find the minimum number of operations required to satisfy the following
conditions:

- nums1[n - 1] is equal to the maximum value among all elements of nums1, i.e.,
  nums1[n - 1] = max(nums1[0], nums1[1], ..., nums1[n - 1]).
- nums2[n - 1] is equal to the maximum value among all elements of nums2, i.e.,
  nums2[n - 1] = max(nums2[0], nums2[1], ..., nums2[n - 1]).

Return an integer denoting the minimum number of operations needed to meet both conditions,
or -1 if it is impossible to satisfy both conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2934
bun fullcheck 2934
```

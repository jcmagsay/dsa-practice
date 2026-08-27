# 88. Merge Sorted Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/merge-sorted-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integer arrays `nums1` and `nums2`, sorted in non-decreasing order,
and two integers `m` and `n`, representing the number of elements in `nums1` and `nums2`
respectively.

Merge `nums1` and `nums2` into a single array sorted in non-decreasing order.

The final sorted array should not be returned by the function, but instead be
stored inside the array `nums1`. To accommodate this, `nums1` has a length of `m + n`,
where the first `m` elements denote the elements that should be merged, and the
last `n` elements are set to `0` and should be ignored. `nums2` has a length of `n`.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 88
bun fullcheck 88
```

# 2740. Find the Value of the Partition

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-value-of-the-partition/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer array nums.

Partition nums into two arrays, nums1 and nums2, such that:

- Each element of the array nums belongs to either the array nums1 or the array nums2.
- Both arrays are non-empty.
- The value of the partition is minimized.

The value of the partition is |max(nums1) - min(nums2)|.

Here, max(nums1) denotes the maximum element of the array nums1, and min(nums2) denotes the
minimum element of the array nums2.

Return the integer denoting the value of such partition.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2740
bun fullcheck 2740
```

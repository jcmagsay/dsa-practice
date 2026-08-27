# 801. Minimum Swaps To Make Sequences Increasing

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integer arrays of the same length nums1 and nums2. In one operation, you are
allowed to swap nums1[i] with nums2[i].

For example, if nums1 = [1,2,3,8], and nums2 = [5,6,7,4], you can swap the element at i = 3 to
obtain nums1 = [1,2,3,4] and nums2 = [5,6,7,8].

Return the minimum number of needed operations to make nums1 and nums2 strictly increasing. The
test cases are generated so that the given input always makes it possible.

An array arr is strictly increasing if and only if
arr[0] < arr[1] < arr[2] < ... < arr[arr.length - 1].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 801
bun fullcheck 801
```

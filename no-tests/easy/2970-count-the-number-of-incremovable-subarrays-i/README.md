# 2970. Count the Number of Incremovable Subarrays I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array of positive integers nums.

A subarray of nums is called incremovable if nums becomes strictly increasing on removing the
subarray. For example, the subarray [3, 4] is an incremovable subarray of [5, 3, 4, 6, 7] because
removing this subarray changes the array [5, 3, 4, 6, 7] to [5, 6, 7] which is strictly
increasing.

Return the total number of incremovable subarrays of nums.

Note that an empty array is considered strictly increasing.

A subarray is a contiguous non-empty sequence of elements within an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2970
bun fullcheck 2970
```

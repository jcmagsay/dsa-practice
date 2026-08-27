# 2779. Maximum Beauty of an Array After Applying Operation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums and a non-negative integer k.

In one operation, you can do the following:

- Choose an index i that hasn't been chosen before from the range [0, nums.length - 1].
- Replace nums[i] with any integer from the range [nums[i] - k, nums[i] + k].

The beauty of the array is the length of the longest subsequence consisting of equal elements.

Return the maximum possible beauty of the array nums after applying the operation any number
of times.

Note that you can apply the operation to each index only once.

A subsequence of an array is a new array generated from the original array by deleting some
elements (possibly none) without changing the order of the remaining elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2779
bun fullcheck 2779
```

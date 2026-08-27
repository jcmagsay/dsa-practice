# 1846. Maximum Element After Decreasing and Rearranging

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of positive integers arr. Perform some operations (possibly none) on
arr so that it satisfies these conditions:

- The value of the first element in arr must be 1.
- The absolute difference between any 2 adjacent elements must be less than or equal to 1.
  In other words, abs(arr[i] - arr[i - 1]) <= 1 for each i where 1 <= i < arr.length
  (0-indexed). abs(x) is the absolute value of x.

There are 2 types of operations that you can perform any number of times:

- Decrease the value of any element of arr to a smaller positive integer.
- Rearrange the elements of arr to be in any order.

Return the maximum possible value of an element in arr after performing the operations to
satisfy the conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1846
bun fullcheck 1846
```

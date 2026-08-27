# 1713. Minimum Operations to Make a Subsequence

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array target that consists of distinct integers and another integer array
arr that can have duplicates.

In one operation, you can insert any integer at any position in arr. For example, if
arr = [1,4,1,2], you can add 3 in the middle and make it [1,4,3,1,2]. Note that you can
insert the integer at the very beginning or end of the array.

Return the minimum number of operations needed to make target a subsequence of arr.

A subsequence of an array is a new array generated from the original array by deleting some
elements (possibly none) without changing the remaining elements' relative order. For
example, [2,7,4] is a subsequence of [4,2,3,7,2,1,4] (the underlined elements),
while [2,4,2] is not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1713
bun fullcheck 1713
```

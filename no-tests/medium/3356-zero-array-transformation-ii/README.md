# 3356. Zero Array Transformation II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/zero-array-transformation-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n and a 2D array queries where
queries[i] = [li, ri, vali].

Each queries[i] represents the following action on nums:

- Decrement the value at each index in the range [li, ri] in nums by at most vali.
- The amount by which each value is decremented can be chosen independently for each index.

A Zero Array is an array with all its elements equal to 0.

Return the minimum possible non-negative value of k, such that after processing the first
k queries in sequence, nums becomes a Zero Array. If no such k exists, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3356
bun fullcheck 3356
```

# 2263. Make Array Non-decreasing or Non-increasing

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. In one operation, you can:

- Choose an index i in the range 0 <= i < nums.length
- Set nums[i] to nums[i] + 1 or nums[i] - 1

Return the minimum number of operations to make nums non-decreasing or non-increasing.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2263
bun fullcheck 2263
```

# 2289. Steps to Make Array Non-decreasing

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/steps-to-make-array-non-decreasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. In one step, remove all elements nums[i]
where nums[i - 1] > nums[i] for all 0 < i < nums.length.

Return the number of steps performed until nums becomes a non-decreasing array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2289
bun fullcheck 2289
```

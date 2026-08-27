# 2576. Find the Maximum Number of Marked Indices

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums.

Initially, all of the indices are unmarked. You are allowed to make this operation any
number of times:

- Pick two different unmarked indices i and j such that 2 * nums[i] <= nums[j], then
  mark i and j.

Return the maximum possible number of marked indices in nums using the above operation
any number of times.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2576
bun fullcheck 2576
```

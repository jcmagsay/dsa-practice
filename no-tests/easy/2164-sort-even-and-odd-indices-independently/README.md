# 2164. Sort Even and Odd Indices Independently

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/sort-even-and-odd-indices-independently/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. Rearrange the values of nums according to the
following rules:

1. Sort the values at odd indices of nums in non-increasing order.
   - For example, if nums = [4,1,2,3] before this step, it becomes [4,3,2,1] after. The values
     at odd indices 1 and 3 are sorted in non-increasing order.
2. Sort the values at even indices of nums in non-decreasing order.
   - For example, if nums = [4,1,2,3] before this step, it becomes [2,1,4,3] after. The values
     at even indices 0 and 2 are sorted in non-decreasing order.

Return the array formed after rearranging the values of nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2164
bun fullcheck 2164
```

# 2357. Make Array Zero by Subtracting Equal Amounts

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a non-negative integer array nums. In one operation, you must:

- Choose a positive integer x such that x is less than or equal to the smallest
  non-zero element in nums.
- Subtract x from every positive element in nums.

Return the minimum number of operations to make every element in nums equal to 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2357
bun fullcheck 2357
```

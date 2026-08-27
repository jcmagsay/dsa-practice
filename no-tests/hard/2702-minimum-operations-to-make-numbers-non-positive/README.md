# 2702. Minimum Operations to Make Numbers Non-positive

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums and two integers x and y. In one operation,
you must choose an index i such that 0 <= i < nums.length and perform the following:

- Decrement nums[i] by x.
- Decrement values by y at all indices except the ith one.

Return the minimum number of operations to make all the integers in nums less than or equal
to zero.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2702
bun fullcheck 2702
```

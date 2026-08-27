# 2256. Minimum Average Difference

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-average-difference/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n.

The average difference of the index i is the absolute difference between the average of the
first i + 1 elements of nums and the average of the last n - i - 1 elements. Both averages
should be rounded down to the nearest integer.

Return the index with the minimum average difference. If there are multiple such indices,
return the smallest one.

Note:

- The absolute difference of two numbers is the absolute value of their difference.
- The average of n elements is the sum of the n elements divided (integer division) by n.
- The average of 0 elements is considered to be 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2256
bun fullcheck 2256
```

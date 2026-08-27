# 1799. Maximize Score After N Operations

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximize-score-after-n-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given nums, an array of positive integers of size 2 * n. You must perform n operations
on this array.

In the ith operation (1-indexed), you will:

- Choose two elements, x and y.
- Receive a score of i * gcd(x, y).
- Remove x and y from nums.

Return the maximum score you can receive after performing n operations.

The function gcd(x, y) is the greatest common divisor of x and y.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1799
bun fullcheck 1799
```

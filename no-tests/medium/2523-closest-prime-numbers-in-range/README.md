# 2523. Closest Prime Numbers in Range

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/closest-prime-numbers-in-range/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two positive integers left and right, find the two integers num1 and num2 such that:

- left <= num1 < num2 <= right
- Both num1 and num2 are prime numbers.
- num2 - num1 is the minimum amongst all other pairs satisfying the above conditions.

Return the positive integer array ans = [num1, num2]. If there are multiple pairs satisfying
these conditions, return the one with the smallest num1 value. If no such numbers exist,
return [-1, -1].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2523
bun fullcheck 2523
```

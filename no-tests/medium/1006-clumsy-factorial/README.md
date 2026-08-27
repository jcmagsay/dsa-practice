# 1006. Clumsy Factorial

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/clumsy-factorial/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The factorial of a positive integer n is the product of all positive integers less
than or equal to n.

- For example, factorial(10) = 10 * 9 * 8 * 7 * 6 * 5 * 4 * 3 * 2 * 1.

We make a clumsy factorial using the integers in decreasing order by swapping out the
multiply operations for a fixed rotation of operations with multiply '*', divide '/',
add '+', and subtract '-' in this order.

- For example, clumsy(10) = 10 * 9 / 8 + 7 - 6 * 5 / 4 + 3 - 2 * 1.

However, these operations are still applied using the usual order of operations of
arithmetic. We do all multiplication and division steps before any addition or
subtraction steps, and multiplication and division steps are processed left to right.

Additionally, the division that we use is floor division such that 10 * 9 / 8 = 90 / 8 = 11.

Given an integer n, return the clumsy factorial of n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1006
bun fullcheck 1006
```

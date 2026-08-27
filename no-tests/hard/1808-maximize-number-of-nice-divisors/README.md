# 1808. Maximize Number of Nice Divisors

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximize-number-of-nice-divisors/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer primeFactors. You are asked to construct a positive
integer n that satisfies the following conditions:

- The number of prime factors of n (not necessarily distinct) is at most primeFactors.
- The number of nice divisors of n is maximized. Note that a divisor of n is nice if it
  is divisible by every prime factor of n. For example, if n = 12, then its prime factors
  are [2,2,3], then 6 and 12 are nice divisors, while 3 and 4 are not.

Return the number of nice divisors of n. Since that number can be too large, return it
modulo 109 + 7.

Note that a prime number is a natural number greater than 1 that is not a product of two
smaller natural numbers. The prime factors of a number n is a list of prime numbers such
that their product equals n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1808
bun fullcheck 1808
```

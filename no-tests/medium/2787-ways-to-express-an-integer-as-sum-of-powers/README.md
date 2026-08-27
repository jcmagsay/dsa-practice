# 2787. Ways to Express an Integer as Sum of Powers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two positive integers n and x.

Return the number of ways n can be expressed as the sum of the xth power of unique positive
integers, in other words, the number of sets of unique integers [n1, n2, ..., nk] where
n = n1x + n2x + ... + nkx.

Since the result can be very large, return it modulo 109 + 7.

For example, if n = 160 and x = 3, one way to express n is n = 23 + 33 + 53.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2787
bun fullcheck 2787
```

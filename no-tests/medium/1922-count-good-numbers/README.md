# 1922. Count Good Numbers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-good-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A digit string is good if the digits (0-indexed) at even indices are even and the digits
at odd indices are prime (2, 3, 5, or 7).

For example, "2582" is good because the digits (2 and 8) at even positions are even and
the digits (5 and 2) at odd positions are prime. However, "3245" is not good because 3
is at an even index but is not even.

Given an integer n, return the total number of good digit strings of length n. Since the
answer may be large, return it modulo 109 + 7.

A digit string is a string consisting of digits 0 through 9 that may contain leading zeros.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1922
bun fullcheck 1922
```

# 3463. Check If Digits Are Equal in String After Operations II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of digits. Perform the following operation repeatedly until
the string has exactly two digits:

- For each pair of consecutive digits in s, starting from the first digit, calculate a new digit
  as the sum of the two digits modulo 10.
- Replace s with the sequence of newly calculated digits, maintaining the order in which they
  are computed.

Return true if the final two digits in s are the same; otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3463
bun fullcheck 3463
```

# 2489. Number of Substrings With Fixed Ratio

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string s, and two integers num1 and num2. num1 and num2 are
coprime numbers.

A ratio substring is a substring of s where the ratio between the number of 0's and
the number of 1's in the substring is exactly num1 : num2.

- For example, if num1 = 2 and num2 = 3, then "01011" and "1110000111" are ratio substrings,
  while "11000" is not.

Return the number of non-empty ratio substrings of s.

Note that:

- A substring is a contiguous sequence of characters within a string.
- Two values x and y are coprime if gcd(x, y) == 1 where gcd(x, y) is the greatest common
  divisor of x and y.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2489
bun fullcheck 2489
```

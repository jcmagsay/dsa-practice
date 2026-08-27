# 2578. Split With Minimum Sum

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/split-with-minimum-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer num, split it into two non-negative integers num1 and num2 such that:

- The concatenation of num1 and num2 is a permutation of num.
  - In other words, the sum of the number of occurrences of each digit in num1 and num2 is equal
    to the number of occurrences of that digit in num.
- num1 and num2 can contain leading zeros.

Return the minimum possible sum of num1 and num2.

Notes:

- It is guaranteed that num does not contain any leading zeros.
- The order of occurrence of the digits in num1 and num2 may differ from the order of occurrence
  of num.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2578
bun fullcheck 2578
```

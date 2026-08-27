# 1881. Maximum Value after Insertion

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-value-after-insertion/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a very large integer n, represented as a string, and an integer digit x.
The digits in n and the digit x are in the inclusive range [1, 9], and n may represent
a negative number.

You want to maximize n's numerical value by inserting x anywhere in the decimal representation
of n. You cannot insert x to the left of the negative sign.

- For example, if n = 73 and x = 6, it would be best to insert it between 7 and 3, making
  n = 763.
- If n = -55 and x = 2, it would be best to insert it before the first 5, making n = -255.

Return a string representing the maximum value of n after the insertion.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1881
bun fullcheck 1881
```

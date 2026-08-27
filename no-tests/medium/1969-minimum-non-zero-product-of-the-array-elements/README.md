# 1969. Minimum Non-Zero Product of the Array Elements

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer p. Consider an array nums (1-indexed) that consists of the
integers in the inclusive range [1, 2p - 1] in their binary representations. You are allowed
to do the following operation any number of times:

- Choose two elements x and y from nums.
- Choose a bit in x and swap it with its corresponding bit in y. Corresponding bit refers to
  the bit that is in the same position in the other integer.

For example, if x = 1101 and y = 0011, after swapping the 2nd bit from the right, we have
x = 1111 and y = 0001.

Find the minimum non-zero product of nums after performing the above operation any number
of times. Return this product modulo 109 + 7.

Note: The answer should be the minimum product before the modulo operation is done.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1969
bun fullcheck 1969
```

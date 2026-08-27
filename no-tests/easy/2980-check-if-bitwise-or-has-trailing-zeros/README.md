# 2980. Check if Bitwise OR Has Trailing Zeros

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of positive integers nums.

You have to check if it is possible to select two or more elements in the array such
that the bitwise OR of the selected elements has at least one trailing zero in its
binary representation.

For example, the binary representation of 5, which is "101", does not have any trailing
zeros, whereas the binary representation of 4, which is "100", has two trailing zeros.

Return true if it is possible to select two or more elements whose bitwise OR has trailing
zeros, return false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2980
bun fullcheck 2980
```

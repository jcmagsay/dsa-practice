# 89. Gray Code

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/gray-code/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An n-bit gray code sequence is a sequence of 2n integers where:

- Every integer is in the inclusive range [0, 2n - 1],
- The first integer is 0,
- An integer appears no more than once in the sequence,
- The binary representation of every pair of adjacent integers differs
  by exactly one bit, and
- The binary representation of the first and last integers differs by
  exactly one bit.
  Given an integer n, return any valid n-bit gray code sequence.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 89
bun fullcheck 89
```

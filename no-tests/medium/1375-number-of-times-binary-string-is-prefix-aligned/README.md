# 1375. Number of Times Binary String Is Prefix-Aligned

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a 1-indexed binary string of length n where all the bits are 0 initially. We will
flip all the bits of this binary string (i.e., change them from 0 to 1) one by one. You are
given a 1-indexed integer array flips where flips[i] indicates that the bit at index i will
be flipped in the ith step.

A binary string is prefix-aligned if, after the ith step, all the bits in the inclusive range
[1, i] are ones and all the other bits are zeros.

Return the number of times the binary string is prefix-aligned during the flipping process.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1375
bun fullcheck 1375
```

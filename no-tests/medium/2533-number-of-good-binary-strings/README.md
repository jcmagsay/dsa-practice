# 2533. Number of Good Binary Strings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-good-binary-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given four integers minLength, maxLength, oneGroup and zeroGroup.

A binary string is good if it satisfies the following conditions:

- The length of the string is in the range [minLength, maxLength].
- The size of each block of consecutive 1's is a multiple of oneGroup.
  - For example in a binary string 00110111100 sizes of each block of consecutive ones
    are [2,4].
- The size of each block of consecutive 0's is a multiple of zeroGroup.
  - For example, in a binary string 00110111100 sizes of each block of consecutive zeros
    are [2,1,2].

Return the number of good binary strings. Since the answer may be too large, return it
modulo 109 + 7.

Note that 0 is considered a multiple of all the numbers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2533
bun fullcheck 2533
```

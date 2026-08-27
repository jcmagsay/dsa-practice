# 2220. Minimum Bit Flips to Convert Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A bit flip of a number x is choosing a bit in the binary representation of x and flipping it
from either 0 to 1 or 1 to 0.

- For example, for x = 7, the binary representation is 111 and we may choose any bit (including
  any leading zeros not shown) and flip it. We can flip the first bit from the right to get 110,
  flip the second bit from the right to get 101, flip the fifth bit from the right (a leading
  zero) to get 10111, etc.

Given two integers start and goal, return the minimum number of bit flips to convert start to
goal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2220
bun fullcheck 2220
```

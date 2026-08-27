# 1611. Minimum One Bit Operations to Make Integers Zero

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer n, you must transform it into 0 using the following operations any number
of times:

- Change the rightmost (0th) bit in the binary representation of n.
- Change the ith bit in the binary representation of n if the (i-1)th bit is set to 1 and the
  (i-2)th through 0th bits are set to 0.

Return the minimum number of operations to transform n into 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1611
bun fullcheck 1611
```

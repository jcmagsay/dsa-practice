# 842. Split Array into Fibonacci Sequence

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/split-array-into-fibonacci-sequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string of digits num, such as "123456579". We can split it into a Fibonacci-like
sequence [123, 456, 579].

Formally, a Fibonacci-like sequence is a list f of non-negative integers such that:

- 0 <= f[i] < 231, (that is, each integer fits in a 32-bit signed integer type),
- f.length >= 3, and
- f[i] + f[i + 1] == f[i + 2] for all 0 <= i < f.length - 2.

Note that when splitting the string into pieces, each piece must not have extra leading zeroes,
except if the piece is the number 0 itself.

Return any Fibonacci-like sequence split from num, or return [] if it cannot be done.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 842
bun fullcheck 842
```

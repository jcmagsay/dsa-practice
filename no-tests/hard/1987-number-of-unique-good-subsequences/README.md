# 1987. Number of Unique Good Subsequences

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-unique-good-subsequences/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string binary. A subsequence of binary is considered good if it is not
empty and has no leading zeros (with the exception of "0").

Find the number of unique good subsequences of binary.

- For example, if binary = "001", then all the good subsequences are ["0", "0", "1"], so the
  unique good subsequences are "0" and "1". Note that subsequences "00", "01", and "001" are
  not good because they have leading zeros.

Return the number of unique good subsequences of binary. Since the answer may be very large,
return it modulo 109 + 7.

A subsequence is a sequence that can be derived from another sequence by deleting some or no
elements without changing the order of the remaining elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1987
bun fullcheck 1987
```

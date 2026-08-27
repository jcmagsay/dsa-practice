# 761. Special Binary String

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/special-binary-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Special binary strings are binary strings with the following two properties:

- The number of 0's is equal to the number of 1's.
- Every prefix of the binary string has at least as many 1's as 0's.

You are given a special binary string s.

A move consists of choosing two consecutive, non-empty, special substrings of s,
and swapping them. Two strings are consecutive if the last character of the first
string is exactly one index before the first character of the second string.

Return the lexicographically largest resulting string possible after applying
the mentioned operations on the string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 761
bun fullcheck 761
```

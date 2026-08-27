# 1638. Count Substrings That Differ by One Character

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings s and t, find the number of ways you can choose a non-empty substring of s
and replace a single character by a different character such that the resulting substring is
a substring of t. In other words, find the number of substrings in s that differ from some
substring in t by exactly one character.

For example, the underlined substrings in "computer" and "computation" only differ by the
'e'/'a', so this is a valid way.

Return the number of substrings that satisfy the condition above.

A substring is a contiguous sequence of characters within a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1638
bun fullcheck 1638
```

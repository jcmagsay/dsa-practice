# 2301. Match Substring After Replacement

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/match-substring-after-replacement/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings s and sub. You are also given a 2D character array mappings where
mappings[i] = [oldi, newi] indicates that you may perform the following operation any number
of times:

- Replace a character oldi of sub with newi.

Each character in sub cannot be replaced more than once.

Return true if it is possible to make sub a substring of s by replacing zero or more characters
according to mappings. Otherwise, return false.

A substring is a contiguous non-empty sequence of characters within a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2301
bun fullcheck 2301
```

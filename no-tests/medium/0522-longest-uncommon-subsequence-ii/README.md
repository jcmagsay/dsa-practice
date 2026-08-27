# 522. Longest Uncommon Subsequence II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-uncommon-subsequence-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of strings strs, return the length of the longest uncommon subsequence
between them. If the longest uncommon subsequence does not exist, return -1.

An uncommon subsequence between an array of strings is a string that is a subsequence
of one string but not the others.

A subsequence of a string s is a string that can be obtained after deleting any number
of characters from s.

For example, "abc" is a subsequence of "aebdc" because you can delete the underlined
characters in "aebdc" to get "abc". Other subsequences of "aebdc" include "aebdc",
"aeb", and "" (empty string).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 522
bun fullcheck 522
```

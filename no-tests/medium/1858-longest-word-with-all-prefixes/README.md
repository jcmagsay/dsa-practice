# 1858. Longest Word With All Prefixes

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-word-with-all-prefixes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of strings words, find the longest string in words such that every
prefix of it is also in words.

- For example, let words = ["a", "app", "ap"]. The string "app" has prefixes "ap" and "a",
  all of which are in words.

Return the string described above. If there is more than one string with the same length,
return the lexicographically smallest one, and if no string exists, return "".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1858
bun fullcheck 1858
```

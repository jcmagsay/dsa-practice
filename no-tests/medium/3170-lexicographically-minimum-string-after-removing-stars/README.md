# 3170. Lexicographically Minimum String After Removing Stars

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s. It may contain any number of '_' characters. Your task is to
remove all '_' characters.

While there is a '*', do the following operation:

- Delete the leftmost '_' and the smallest non-'_' character to its left. If there are several
  smallest characters, you can delete any of them.

Return the lexicographically smallest resulting string after removing all '*' characters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3170
bun fullcheck 3170
```

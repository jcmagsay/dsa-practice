# 1328. Break a Palindrome

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/break-a-palindrome/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a palindromic string of lowercase English letters palindrome, replace exactly one
character with any lowercase English letter so that the resulting string is not a palindrome
and that it is the lexicographically smallest one possible.

Return the resulting string. If there is no way to replace a character to make it not a
palindrome, return an empty string.

A string a is lexicographically smaller than a string b (of the same length) if in the first
position where a and b differ, a has a character strictly smaller than the corresponding
character in b. For example, "abcc" is lexicographically smaller than "abcd" because the
first position they differ is at the fourth character, and 'c' is smaller than 'd'.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1328
bun fullcheck 1328
```

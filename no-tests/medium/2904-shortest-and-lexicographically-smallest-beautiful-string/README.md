# 2904. Shortest and Lexicographically Smallest Beautiful String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string s and a positive integer k.

A substring of s is beautiful if the number of 1's in it is exactly k.

Let len be the length of the shortest beautiful substring.

Return the lexicographically smallest beautiful substring of string s with length equal to
len. If s doesn't contain a beautiful substring, return an empty string.

A string a is lexicographically larger than a string b (of the same length) if in the first
position where a and b differ, a has a character strictly larger than the corresponding
character in b.

- For example, "abcd" is lexicographically larger than "abcc" because the first position they
  differ is at the fourth character, and d is greater than c.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2904
bun fullcheck 2904
```

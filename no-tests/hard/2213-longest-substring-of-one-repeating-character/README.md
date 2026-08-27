# 2213. Longest Substring of One Repeating Character

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/longest-substring-of-one-repeating-character/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string s. You are also given a 0-indexed string queryCharacters of
length k and a 0-indexed array of integer indices queryIndices of length k, both of which are
used to describe k queries.

The ith query updates the character in s at index queryIndices[i] to the character
queryCharacters[i].

Return an array lengths of length k where lengths[i] is the length of the longest substring of
s consisting of only one repeating character after the ith query is performed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2213
bun fullcheck 2213
```

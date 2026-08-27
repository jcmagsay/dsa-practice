# 1657. Determine if Two Strings Are Close

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/determine-if-two-strings-are-close/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Two strings are considered close if you can attain one from the other using the following
operations:

- Operation 1: Swap any two existing characters.
  For example, abcde -> aecdb
- Operation 2: Transform every occurrence of one existing character into another existing
  character, and do the same with the other character.
  For example, aacabb -> bbcbaa (all a's turn into b's, and all b's turn into a's)

You can use the operations on either string as many times as necessary.

Given two strings, word1 and word2, return true if word1 and word2 are close, and false
otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1657
bun fullcheck 1657
```

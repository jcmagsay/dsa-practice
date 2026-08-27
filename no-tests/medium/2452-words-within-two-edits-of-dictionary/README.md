# 2452. Words Within Two Edits of Dictionary

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/words-within-two-edits-of-dictionary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two string arrays, queries and dictionary. All words in each array comprise of
lowercase English letters and have the same length.

In one edit you can take a word from queries, and change any letter in it to any other letter.
Find all words from queries that, after a maximum of two edits, equal some word from dictionary.

Return a list of all words from queries, that match with some word from dictionary after a
maximum of two edits. Return the words in the same order they appear in queries.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2452
bun fullcheck 2452
```

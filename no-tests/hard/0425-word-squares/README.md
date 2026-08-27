# 425. Word Squares

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/word-squares/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of unique strings words, return all the word squares you can build from
words. The same word from words can be used multiple times. You can return the answer
in any order.

A sequence of strings forms a valid word square if the kth row and column read the same
string, where 0 <= k < max(numRows, numColumns).

- For example, the word sequence ["ball","area","lead","lady"] forms a word square because
  each word reads the same both horizontally and vertically.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 425
bun fullcheck 425
```

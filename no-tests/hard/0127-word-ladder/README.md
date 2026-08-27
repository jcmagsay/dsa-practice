# 127. Word Ladder

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/word-ladder/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A transformation sequence from word beginWord to word endWord using a dictionary
wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:

- Every adjacent pair of words differs by a single letter.
- Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to
  be in wordList.
- sk == endWord
  Given two words, beginWord and endWord, and a dictionary wordList, return the
  number of words in the shortest transformation sequence from beginWord to
  endWord, or 0 if no such sequence exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 127
bun fullcheck 127
```

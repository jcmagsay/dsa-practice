# 748. Shortest Completing Word

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/shortest-completing-word/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string licensePlate and an array of strings words, find the shortest completing
word in words.

A completing word is a word that contains all the letters in licensePlate. Ignore numbers
and spaces in licensePlate, and treat letters as case insensitive. If a letter appears more
than once in licensePlate, then it must appear in the word the same number of times or more.

For example, if licensePlate = "aBc 12c", then it contains letters 'a', 'b' (ignoring case),
and 'c' twice. Possible completing words are "abccdef", "caaacab", and "cbca".

Return the shortest completing word in words. It is guaranteed an answer exists. If there
are multiple shortest completing words, return the first one that occurs in words.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 748
bun fullcheck 748
```

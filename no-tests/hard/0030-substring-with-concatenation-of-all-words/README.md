# 30. Substring with Concatenation of All Words

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/substring-with-concatenation-of-all-words/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and an array of strings words. All the strings of words are of the same
length.

A concatenated substring in s is a substring that contains all the strings of any permutation of
words concatenated.

- For example, if words = ["ab","cd","ef"], then "abcdef", "abefcd", "cdabef", "cdefab", "efabcd",
  and "efcdab" are all concatenated strings. "acdbef" is not a concatenated substring because it is
  not the concatenation of any permutation of words.

Return the starting indices of all the concatenated substrings in s. You can return the answer in
any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 30
bun fullcheck 30
```

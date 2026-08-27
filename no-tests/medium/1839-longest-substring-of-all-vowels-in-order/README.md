# 1839. Longest Substring Of All Vowels in Order

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A string is considered beautiful if it satisfies the following conditions:

- Each of the 5 English vowels ('a', 'e', 'i', 'o', 'u') must appear at least once in it.
- The letters must be sorted in alphabetical order (i.e. all 'a's before 'e's, all 'e's
  before 'i's, etc.).

For example, strings "aeiou" and "aaaaaaeiiiioou" are considered beautiful, but "uaeio", "aeoiu",
and "aaaeeeooo" are not beautiful.

Given a string word consisting of English vowels, return the length of the longest beautiful
substring of word. If no such substring exists, return 0.

A substring is a contiguous sequence of characters in a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1839
bun fullcheck 1839
```

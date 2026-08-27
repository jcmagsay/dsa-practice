# 1531. String Compression II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/string-compression-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Run-length encoding is a string compression method that works by replacing consecutive
identical characters (repeated 2 or more times) with the concatenation of the character
and the number marking the count of the characters (length of the run). For example,
to compress the string "aabccc" we replace "aa" by "a2" and replace "ccc" by "c3". Thus
the compressed string becomes "a2bc3".

Notice that in this problem, we are not adding '1' after single characters.

Given a string s and an integer k. You need to delete at most k characters from s such that
the run-length encoded version of s has minimum length.

Find the minimum length of the run-length encoded version of s after deleting at most
k characters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1531
bun fullcheck 1531
```

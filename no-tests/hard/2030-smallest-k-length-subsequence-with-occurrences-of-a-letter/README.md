# 2030. Smallest K-Length Subsequence With Occurrences of a Letter

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s, an integer k, a letter letter, and an integer repetition.

Return the lexicographically smallest subsequence of s of length k that has the letter
letter appear at least repetition times. The test cases are generated so that the letter
appears in s at least repetition times.

A subsequence is a string that can be derived from another string by deleting some or no
characters without changing the order of the remaining characters.

A string a is lexicographically smaller than a string b if in the first position where a
and b differ, string a has a letter that appears earlier in the alphabet than the
corresponding letter in b.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2030
bun fullcheck 2030
```

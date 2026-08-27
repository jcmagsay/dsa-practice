# 2370. Longest Ideal Subsequence

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-ideal-subsequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of lowercase letters and an integer k. We call a string
t ideal if the following conditions are satisfied:

- t is a subsequence of the string s.
- The absolute difference in the alphabet order of every two adjacent letters in t is less
  than or equal to k.

Return the length of the longest ideal string.

A subsequence is a string that can be derived from another string by deleting some or no
characters without changing the order of the remaining characters.

Note that the alphabet order is not cyclic. For example, the absolute difference in the
alphabet order of 'a' and 'z' is 25, not 1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2370
bun fullcheck 2370
```

# 1147. Longest Chunked Palindrome Decomposition

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string text. You should split it to k substrings (subtext1,
subtext2, ..., subtextk) such that:

- subtexti is a non-empty string.
- The concatenation of all the substrings is equal to text (i.e., subtext1 + subtext2
  - ... + subtextk == text).
- subtexti == subtextk - i + 1 for all valid values of i (i.e., 1 <= i <= k).

Return the largest possible value of k.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1147
bun fullcheck 1147
```

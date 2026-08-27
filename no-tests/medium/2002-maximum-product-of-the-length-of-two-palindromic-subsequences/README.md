# 2002. Maximum Product of the Length of Two Palindromic Subsequences

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string s, find two disjoint palindromic subsequences of s such that the product of their
lengths is maximized. The two subsequences are disjoint if they do not both pick a character at
the same index.

Return the maximum possible product of the lengths of the two palindromic subsequences.

A subsequence is a string that can be derived from another string by deleting some or no
characters without changing the order of the remaining characters. A string is palindromic
if it reads the same forward and backward.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2002
bun fullcheck 2002
```

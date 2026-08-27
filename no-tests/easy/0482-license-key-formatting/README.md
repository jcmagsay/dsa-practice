# 482. License Key Formatting

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/license-key-formatting/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a license key represented as a string s that consists of only alphanumeric
characters and dashes. The string is separated into n + 1 groups by n dashes. You are
also given an integer k.

We want to reformat the string s such that each group contains exactly k characters,
except for the first group, which could be shorter than k but still must contain at
least one character. Furthermore, there must be a dash inserted between two groups,
and you should convert all lowercase letters to uppercase.

Return the reformatted license key.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 482
bun fullcheck 482
```

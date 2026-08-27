# 727. Minimum Window Subsequence

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-window-subsequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given strings s1 and s2, return the minimum contiguous substring part of s1, so that
s2 is a subsequence of the part.

If there is no such window in s1 that covers all characters in s2, return the empty
string "". If there are multiple such minimum-length windows, return the one with the
left-most starting index.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 727
bun fullcheck 727
```

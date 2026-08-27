# 3104. Find Longest Self-Contained Substring

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-longest-self-contained-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string s, your task is to find the length of the longest self-contained substring
of s.

A substring t of a string s is called self-contained if t != s and for every character in
t, it doesn't exist in the rest of s.

Return the length of the longest self-contained substring of s if it exists, otherwise,
return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3104
bun fullcheck 3104
```

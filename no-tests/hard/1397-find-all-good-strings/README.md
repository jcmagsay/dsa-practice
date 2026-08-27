# 1397. Find All Good Strings

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-all-good-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the strings s1 and s2 of size n and the string evil, return the number of good strings.

A good string has size n, it is alphabetically greater than or equal to s1, it is alphabetically
smaller than or equal to s2, and it does not contain the string evil as a substring. Since the
answer can be a huge number, return this modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1397
bun fullcheck 1397
```

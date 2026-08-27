# 467. Unique Substrings in Wraparound String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/unique-substrings-in-wraparound-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We define the string base to be the infinite wraparound string of "abcdefghijklmnopqrstuvwxyz",
so base will look like this:

- "...zabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcd....".

Given a string s, return the number of unique non-empty substrings of s are present in base.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 467
bun fullcheck 467
```

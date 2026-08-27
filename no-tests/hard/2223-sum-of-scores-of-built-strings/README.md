# 2223. Sum of Scores of Built Strings

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-scores-of-built-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are building a string s of length n one character at a time, prepending each new character
to the front of the string. The strings are labeled from 1 to n, where the string with length
i is labeled si.

- For example, for s = "abaca", s1 == "a", s2 == "ca", s3 == "aca", etc.

The score of si is the length of the longest common prefix between si and sn (Note that s == sn).

Given the final string s, return the sum of the score of every si.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2223
bun fullcheck 2223
```

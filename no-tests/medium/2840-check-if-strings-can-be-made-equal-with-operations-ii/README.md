# 2840. Check if Strings Can be Made Equal With Operations II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings s1 and s2, both of length n, consisting of lowercase English letters.

You can apply the following operation on any of the two strings any number of times:

- Choose any two indices i and j such that i < j and the difference j - i is even, then swap the
  two characters at those indices in the string.

Return true if you can make the strings s1 and s2 equal, and false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2840
bun fullcheck 2840
```

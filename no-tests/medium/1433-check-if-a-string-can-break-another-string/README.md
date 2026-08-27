# 1433. Check If a String Can Break Another String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-if-a-string-can-break-another-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings: s1 and s2 with the same size, check if some permutation of string s1 can
break some permutation of string s2 or vice-versa. In other words s2 can break s1 or vice-versa.

A string x can break string y (both of size n) if x[i] >= y[i] (in alphabetical order) for all
i between 0 and n-1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1433
bun fullcheck 1433
```

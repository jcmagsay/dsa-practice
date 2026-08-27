# 990. Satisfiability of Equality Equations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/satisfiability-of-equality-equations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of strings equations that represent relationships between variables where
each string equations[i] is of length 4 and takes one of two different forms: "xi==yi" or
"xi!=yi".Here, xi and yi are lowercase letters (not necessarily different) that represent
one-letter variable names.

Return true if it is possible to assign integers to variable names so as to satisfy all the given
equations, or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 990
bun fullcheck 990
```

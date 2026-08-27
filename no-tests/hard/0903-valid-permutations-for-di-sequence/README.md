# 903. Valid Permutations for DI Sequence

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/valid-permutations-for-di-sequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s of length n where s[i] is either:

- 'D' means decreasing, or
- 'I' means increasing.

A permutation perm of n + 1 integers of all the integers in the range [0, n] is called a
valid permutation if for all valid i:

- If s[i] == 'D', then perm[i] > perm[i + 1], and
- If s[i] == 'I', then perm[i] < perm[i + 1].

Return the number of valid permutations perm. Since the answer may be large, return it
modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 903
bun fullcheck 903
```

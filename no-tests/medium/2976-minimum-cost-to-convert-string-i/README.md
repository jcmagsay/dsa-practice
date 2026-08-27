# 2976. Minimum Cost to Convert String I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed strings source and target, both of length n and consisting of
lowercase English letters. You are also given two 0-indexed character arrays original and
changed, and an integer array cost, where cost[i] represents the cost of changing the character
original[i] to the character changed[i].

You start with the string source. In one operation, you can pick a character x from the string
and change it to the character y at a cost of z if there exists any index j such that
cost[j] == z, original[j] == x, and changed[j] == y.

Return the minimum cost to convert the string source to the string target using any number of
operations. If it is impossible to convert source to target, return -1.

Note that there may exist indices i, j such that original[j] == original[i] and
changed[j] == changed[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2976
bun fullcheck 2976
```

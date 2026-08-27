# 1238. Circular Permutation in Binary Representation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/circular-permutation-in-binary-representation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given 2 integers n and start. Your task is return any permutation p of (0,1,2.....,2^n -1)
such that:

- p[0] = start
- p[i] and p[i+1] differ by only one bit in their binary representation.
- p[0] and p[2^n -1] must also differ by only one bit in their binary representation.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1238
bun fullcheck 1238
```

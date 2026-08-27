# 2683. Neighboring Bitwise XOR

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/neighboring-bitwise-xor/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A 0-indexed array derived with length n is derived by computing the bitwise XOR (⊕)
of adjacent values in a binary array original of length n.

Specifically, for each index i in the range [0, n - 1]:

- If i = n - 1, then derived[i] = original[i] ⊕ original[0].
- Otherwise, derived[i] = original[i] ⊕ original[i + 1].

Given an array derived, your task is to determine whether there exists a valid binary
array original that could have formed derived.

Return true if such an array exists or false otherwise.

- A binary array is an array containing only 0's and 1's

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2683
bun fullcheck 2683
```

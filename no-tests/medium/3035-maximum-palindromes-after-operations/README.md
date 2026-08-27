# 3035. Maximum Palindromes After Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-palindromes-after-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string array words having length n and containing 0-indexed strings.

You are allowed to perform the following operation any number of times (including zero):

- Choose integers i, j, x, and y such that 0 <= i, j < n, 0 <= x < words[i].length,
  0 <= y < words[j].length, and swap the characters words[i][x] and words[j][y].

Return an integer denoting the maximum number of palindromes words can contain, after performing
some operations.

Note: i and j may be equal during an operation.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3035
bun fullcheck 3035
```

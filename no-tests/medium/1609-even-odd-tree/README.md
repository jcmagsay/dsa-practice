# 1609. Even Odd Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/even-odd-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A binary tree is named Even-Odd if it meets the following conditions:

- The root of the binary tree is at level index 0, its children are at level index 1, their
  children are at level index 2, etc.
- For every even-indexed level, all nodes at the level have odd integer values in strictly
  increasing order (from left to right).
- For every odd-indexed level, all nodes at the level have even integer values in strictly
  decreasing order (from left to right).

Given the root of a binary tree, return true if the binary tree is Even-Odd, otherwise
return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1609
bun fullcheck 1609
```

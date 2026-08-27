# 2649. Nested Array Generator

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/nested-array-generator/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a multi-dimensional array of integers, return a generator object which yields
integers in the same order as inorder traversal.

A multi-dimensional array is a recursive data structure that contains both integers
and other multi-dimensional arrays.

inorder traversal iterates over each array from left to right, yielding any integers
it encounters or applying inorder traversal to any arrays it encounters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2649
bun fullcheck 2649
```

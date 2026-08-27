# 1022. Sum of Root To Leaf Binary Numbers

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary tree where each node has a value 0 or 1. Each root-to-leaf
path represents a binary number starting with the most significant bit.

For example, if the path is 0 -> 1 -> 1 -> 0 -> 1, then this could represent 01101 in binary,
which is 13.

For all leaves in the tree, consider the numbers represented by the path from the root to that
leaf. Return the sum of these numbers.

The test cases are generated so that the answer fits in a 32-bits integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1022
bun fullcheck 1022
```

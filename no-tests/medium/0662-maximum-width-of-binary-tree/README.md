# 662. Maximum Width of Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-width-of-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree, return the maximum width of the given tree.

The maximum width of a tree is the maximum width among all levels.

The width of one level is defined as the length between the end-nodes (the leftmost and
rightmost non-null nodes), where the null nodes between the end-nodes that would be present
in a complete binary tree extending down to that level are also counted into the length
calculation.

It is guaranteed that the answer will in the range of a 32-bit signed integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 662
bun fullcheck 662
```

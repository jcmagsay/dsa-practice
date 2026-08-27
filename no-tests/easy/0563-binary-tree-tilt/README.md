# 563. Binary Tree Tilt

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/binary-tree-tilt/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree, return the sum of every tree node's tilt.

The tilt of a tree node is the absolute difference between the sum of all
left subtree node values and all right subtree node values. If a node does
not have a left child, then the sum of the left subtree node values is
treated as 0. The rule is similar if the node does not have a right child.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 563
bun fullcheck 563
```

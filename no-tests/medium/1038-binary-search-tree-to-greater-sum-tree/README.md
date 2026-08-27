# 1038. Binary Search Tree to Greater Sum Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a Binary Search Tree (BST), convert it to a Greater Tree such that every
key of the original BST is changed to the original key plus the sum of all keys greater
than the original key in BST.

As a reminder, a binary search tree is a tree that satisfies these constraints:

- The left subtree of a node contains only nodes with keys less than the node's key.
- The right subtree of a node contains only nodes with keys greater than the node's key.
- Both the left and right subtrees must also be binary search trees.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1038
bun fullcheck 1038
```

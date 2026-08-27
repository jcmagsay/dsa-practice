# 2764. Is Array a Preorder of Some ‌Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 0-indexed integer 2D array nodes, your task is to determine if the given array represents
the preorder traversal of some binary tree.

For each index i, nodes[i] = [id, parentId], where id is the id of the node at the index i and
parentId is the id of its parent in the tree (if the node has no parent, then parentId == -1).

Return true if the given array represents the preorder traversal of some tree, and false
otherwise.

Note: the preorder traversal of a tree is a recursive way to traverse a tree in which we first
visit the current node, then we do the preorder traversal for the left child, and finally, we
do it for the right child.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2764
bun fullcheck 2764
```

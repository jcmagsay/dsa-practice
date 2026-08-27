# 1932. Merge BSTs to Create Single BST

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/merge-bsts-to-create-single-bst/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given n BST (binary search tree) root nodes for n separate BSTs stored in an array
trees (0-indexed). Each BST in trees has at most 3 nodes, and no two roots have the same
value. In one operation, you can:

- Select two distinct indices i and j such that the value stored at one of the leaves of
  trees[i] is equal to the root value of trees[j].
- Replace the leaf node in trees[i] with trees[j].
- Remove trees[j] from trees.

Return the root of the resulting BST if it is possible to form a valid BST after
performing n - 1 operations, or null if it is impossible to create a valid BST.

A BST (binary search tree) is a binary tree where each node satisfies the following property:

- Every node in the node's left subtree has a value strictly less than the node's value.
- Every node in the node's right subtree has a value strictly greater than the node's value.

A leaf is a node that has no children.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1932
bun fullcheck 1932
```

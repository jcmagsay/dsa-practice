# 1485. Clone Binary Tree With Random Pointer

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/clone-binary-tree-with-random-pointer/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A binary tree is given such that each node contains an additional random pointer which
could point to any node in the tree or null.

Return a deep copy of the tree.

The tree is represented in the same input/output way as normal binary trees where each
node is represented as a pair of [val, random_index] where:

- val: an integer representing Node.val
- random_index: the index of the node (in the input) where the random pointer points to,
  or null if it does not point to any node.

You will be given the tree in class Node and you should return the cloned tree in class
NodeCopy. NodeCopy class is just a clone of Node class with the same attributes and constructors.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1485
bun fullcheck 1485
```

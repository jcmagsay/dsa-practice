# 510. Inorder Successor in BST II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/inorder-successor-in-bst-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a node in a binary search tree, return the in-order successor of that node in the BST.
If that node has no in-order successor, return null.

The successor of a node is the node with the smallest key greater than node.val.

You will have direct access to the node but not to the root of the tree. Each node will have
a reference to its parent node. Below is the definition for Node:

class Node {
public int val;
public Node left;
public Node right;
public Node parent;
}

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 510
bun fullcheck 510
```

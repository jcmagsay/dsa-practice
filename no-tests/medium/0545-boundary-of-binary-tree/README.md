# 545. Boundary of Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/boundary-of-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The boundary of a binary tree is the concatenation of the root, the left boundary, the leaves
ordered from left-to-right, and the reverse order of the right boundary.

The left boundary is the set of nodes defined by the following:

- The root node's left child is in the left boundary. If the root does not have a left child,
  then the left boundary is empty.
- If a node in the left boundary and has a left child, then the left child is in the left
  boundary.
- If a node is in the left boundary, has no left child, but has a right child, then the right
  child is in the left boundary.
- The leftmost leaf is not in the left boundary.

The right boundary is similar to the left boundary, except it is the right side of the root's
right subtree. Again, the leaf is not part of the right boundary, and the right boundary is
empty if the root does not have a right child.

The leaves are nodes that do not have any children. For this problem, the root is not a leaf.

Given the root of a binary tree, return the values of its boundary.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 545
bun fullcheck 545
```

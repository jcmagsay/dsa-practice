# 2773. Height of Special Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/height-of-special-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a root, which is the root of a special binary tree with n nodes. The nodes of
the special binary tree are numbered from 1 to n. Suppose the tree has k leaves in the
following order: b1 < b2 < ... < bk.

The leaves of this tree have a special property! That is, for every leaf bi, the following
conditions hold:

- The right child of bi is bi + 1 if i < k, and b1 otherwise.
- The left child of bi is bi - 1 if i > 1, and bk otherwise.

Return the height of the given tree.

Note: The height of a binary tree is the length of the longest path from the root to any
other node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2773
bun fullcheck 2773
```

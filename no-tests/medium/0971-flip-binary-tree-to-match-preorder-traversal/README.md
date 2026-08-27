# 971. Flip Binary Tree To Match Preorder Traversal

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary tree with n nodes, where each node is uniquely assigned a
value from 1 to n. You are also given a sequence of n values voyage, which is the desired
pre-order traversal of the binary tree.

Any node in the binary tree can be flipped by swapping its left and right subtrees. For
example, flipping node 1 will have the following effect.

Flip the smallest number of nodes so that the pre-order traversal of the tree matches voyage.

Return a list of the values of all flipped nodes. You may return the answer in any order.
If it is impossible to flip the nodes in the tree to make the pre-order traversal match
voyage, return the list [-1].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 971
bun fullcheck 971
```

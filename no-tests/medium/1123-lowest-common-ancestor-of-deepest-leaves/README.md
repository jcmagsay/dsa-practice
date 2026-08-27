# 1123. Lowest Common Ancestor of Deepest Leaves

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree, return the lowest common ancestor of its deepest leaves.

Recall that:

- The node of a binary tree is a leaf if and only if it has no children
- The depth of the root of the tree is 0. if the depth of a node is d, the depth of each of
  its children is d + 1.
- The lowest common ancestor of a set S of nodes, is the node A with the largest depth such
  that every node in S is in the subtree with root A.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1123
bun fullcheck 1123
```

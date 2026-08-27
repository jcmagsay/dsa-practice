# 1080. Insufficient Nodes in Root to Leaf Paths

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree and an integer limit, delete all insufficient nodes in the
tree simultaneously, and return the root of the resulting binary tree.

A node is insufficient if every root to leaf path intersecting this node has a sum strictly
less than limit.

A leaf is a node with no children.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1080
bun fullcheck 1080
```

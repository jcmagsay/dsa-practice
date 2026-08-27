# 1483. Kth Ancestor of a Tree Node

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a tree with n nodes numbered from 0 to n - 1 in the form of a parent array
parent where parent[i] is the parent of ith node. The root of the tree is node 0. Find the
kth ancestor of a given node.

The kth ancestor of a tree node is the kth node in the path from that node to the root node.

Implement the TreeAncestor class:

- TreeAncestor(int n, int[] parent) Initializes the object with the number of nodes in the tree
  and the parent array.
- int getKthAncestor(int node, int k) return the kth ancestor of the given node node. If there
  is no such ancestor, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1483
bun fullcheck 1483
```

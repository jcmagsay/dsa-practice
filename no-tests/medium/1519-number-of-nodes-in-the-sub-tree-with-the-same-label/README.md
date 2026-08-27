# 1519. Number of Nodes in the Sub-Tree With the Same Label

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a tree (i.e. a connected, undirected graph that has no cycles)
consisting of n nodes numbered from 0 to n - 1 and exactly n - 1 edges. The
root of the tree is the node 0, and each node of the tree has a label which
is a lower-case character given in the string labels (i.e. The node with the
number i has the label labels[i]).

The edges array is given on the form edges[i] = [ai, bi], which means there
is an edge between nodes ai and bi in the tree.

Return an array of size n where ans[i] is the number of nodes in the subtree
of the ith node which have the same label as node i.

A subtree of a tree T is the tree consisting of a node in T and all of its
descendant nodes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1519
bun fullcheck 1519
```

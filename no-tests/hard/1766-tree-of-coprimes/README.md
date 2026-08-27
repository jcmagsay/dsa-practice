# 1766. Tree of Coprimes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/tree-of-coprimes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a tree (i.e., a connected, undirected graph that has no cycles) consisting of n nodes
numbered from 0 to n - 1 and exactly n - 1 edges. Each node has a value associated with it,
and the root of the tree is node 0.

To represent this tree, you are given an integer array nums and a 2D array edges. Each nums[i]
represents the ith node's value, and each edges[j] = [uj, vj] represents an edge between nodes
uj and vj in the tree.

Two values x and y are coprime if gcd(x, y) == 1 where gcd(x, y) is the greatest common divisor
of x and y.

An ancestor of a node i is any other node on the shortest path from node i to the root. A node
is not considered an ancestor of itself.

Return an array ans of size n, where ans[i] is the closest ancestor to node i such that
nums[i] and nums[ans[i]] are coprime, or -1 if there is no such ancestor.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1766
bun fullcheck 1766
```

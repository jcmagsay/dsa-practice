# 310. Minimum Height Trees

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-height-trees/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A tree is an undirected graph in which any two vertices are connected by exactly one
path. In other words, any connected graph without simple cycles is a tree.

Given a tree of n nodes labelled from 0 to n - 1, and an array of n - 1 edges where
edges[i] = [ai, bi] indicates that there is an undirected edge between the two nodes
ai and bi in the tree, you can choose any node of the tree as the root. When you select
a node x as the root, the result tree has height h. Among all possible rooted trees,
those with minimum height (i.e. min(h)) are called minimum height trees (MHTs).

Return a list of all MHTs' root labels. You can return the answer in any order.

The height of a rooted tree is the number of edges on the longest downward path
between the root and a leaf.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 310
bun fullcheck 310
```

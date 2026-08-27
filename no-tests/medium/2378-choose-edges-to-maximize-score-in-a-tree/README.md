# 2378. Choose Edges to Maximize Score in a Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a weighted tree consisting of n nodes numbered from 0 to n - 1.

The tree is rooted at node 0 and represented with a 2D array edges of size n where
edges[i] = [pari, weighti] indicates that node pari is the parent of node i, and the
edge between them has a weight equal to weighti. Since the root does not have a parent,
you have edges[0] = [-1, -1].

Choose some edges from the tree such that no two chosen edges are adjacent and the sum
of the weights of the chosen edges is maximized.

Return the maximum sum of the chosen edges.

Note:

- You are allowed to not choose any edges in the tree, the sum of weights in this case will be 0.
- Two edges Edge1 and Edge2 in the tree are adjacent if they have a common node.
  - In other words, they are adjacent if Edge1 connects nodes a and b and Edge2 connects nodes
    b and c.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2378
bun fullcheck 2378
```

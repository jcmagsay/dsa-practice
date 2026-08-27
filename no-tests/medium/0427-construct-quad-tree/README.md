# 427. Construct Quad Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/construct-quad-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a n * n matrix grid of 0's and 1's only. We want to represent grid with a Quad-Tree.

Return the root of the Quad-Tree representing grid.

A Quad-Tree is a tree data structure in which each internal node has exactly four children.
Besides, each node has two attributes:

- val: True if the node represents a grid of 1's or False if the node represents a grid of
  0's. Notice that you can assign the val to True or False when isLeaf is False, and both are
  accepted in the answer.
- isLeaf: True if the node is a leaf node on the tree or False if the node has four children.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 427
bun fullcheck 427
```

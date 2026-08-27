# 1719. Number Of Ways To Reconstruct A Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array pairs, where pairs[i] = [xi, yi], and:

- There are no duplicates.
- xi < yi

Let ways be the number of rooted trees that satisfy the following conditions:

- The tree consists of nodes whose values appeared in pairs.
- A pair [xi, yi] exists in pairs if and only if xi is an ancestor of yi or yi is
  an ancestor of xi.
- Note: the tree does not have to be a binary tree.

Two ways are considered to be different if there is at least one node that has different
parents in both ways.

Return:

- 0 if ways == 0
- 1 if ways == 1
- 2 if ways > 1

A rooted tree is a tree that has a single root node, and all edges are oriented to be
outgoing from the root.

An ancestor of a node is any node on the path from the root to that node (excluding
the node itself). The root has no ancestors.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1719
bun fullcheck 1719
```

# 1516. Move Sub-Tree of N-Ary Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of an N-ary tree of unique values, and two nodes of the tree p and q.

You should move the subtree of the node p to become a direct child of node q. If p is
already a direct child of q, do not change anything. Node p must be the last child in
the children list of node q.

Return the root of the tree after adjusting it.

There are 3 cases for nodes p and q:

1. Node q is in the sub-tree of node p.
2. Node p is in the sub-tree of node q.
3. Neither node p is in the sub-tree of node q nor node q is in the sub-tree of node p.

In cases 2 and 3, you just need to move p (with its sub-tree) to be a child of q, but in
case 1 the tree may be disconnected, thus you need to reconnect the tree again. Please
read the examples carefully before solving this problem.

Nary-Tree input serialization is represented in their level order traversal, each group
of children is separated by the null value (See examples).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1516
bun fullcheck 1516
```

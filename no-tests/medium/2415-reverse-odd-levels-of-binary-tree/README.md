# 2415. Reverse Odd Levels of Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a perfect binary tree, reverse the node values at each odd level of the tree.

- For example, suppose the node values at level 3 are [2,1,3,4,7,11,29,18], then it should
  become [18,29,11,7,4,3,1,2].

Return the root of the reversed tree.

A binary tree is perfect if all parent nodes have two children and all leaves are on the same
level.

The level of a node is the number of edges along the path between it and the root node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2415
bun fullcheck 2415
```

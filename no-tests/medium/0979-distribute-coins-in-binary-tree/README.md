# 979. Distribute Coins in Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/distribute-coins-in-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary tree with n nodes where each node in the tree has node.val
coins. There are n coins in total throughout the whole tree.

In one move, we may choose two adjacent nodes and move one coin from one node to another.
A move may be from parent to child, or from child to parent.

Return the minimum number of moves required to make every node have exactly one coin.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 979
bun fullcheck 979
```

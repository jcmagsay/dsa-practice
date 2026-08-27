# 2049. Count Nodes With the Highest Score

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-nodes-with-the-highest-score/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a binary tree rooted at 0 consisting of n nodes. The nodes are labeled from 0 to n - 1.
You are given a 0-indexed integer array parents representing the tree, where parents[i] is the
parent of node i. Since node 0 is the root, parents[0] == -1.

Each node has a score. To find the score of a node, consider if the node and the edges connected
to it were removed. The tree would become one or more non-empty subtrees. The size of a subtree
is the number of the nodes in it. The score of the node is the product of the sizes of all
those subtrees.

Return the number of nodes that have the highest score.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2049
bun fullcheck 2049
```

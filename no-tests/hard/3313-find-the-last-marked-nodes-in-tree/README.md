# 3313. Find the Last Marked Nodes in Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-the-last-marked-nodes-in-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There exists an undirected tree with n nodes numbered 0 to n - 1. You are given a 2D
integer array edges of length n - 1, where edges[i] = [ui, vi] indicates that there
is an edge between nodes ui and vi in the tree.

Initially, all nodes are unmarked. After every second, you mark all unmarked nodes which
have at least one marked node adjacent to them.

Return an array nodes where nodes[i] is the last node to get marked in the tree, if you
mark node i at time t = 0. If nodes[i] has multiple answers for any node i, you can
choose any one answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3313
bun fullcheck 3313
```

# 2359. Find Closest Node to Given Two Nodes

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a directed graph of n nodes numbered from 0 to n - 1, where each node has at
most one outgoing edge.

The graph is represented with a given 0-indexed array edges of size n, indicating that there
is a directed edge from node i to node edges[i]. If there is no outgoing edge from i, then
edges[i] == -1.

You are also given two integers node1 and node2.

Return the index of the node that can be reached from both node1 and node2, such that the maximum
between the distance from node1 to that node, and from node2 to that node is minimized. If there
are multiple answers, return the node with the smallest index, and if no possible answer exists,
return -1.

Note that edges may contain cycles.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2359
bun fullcheck 2359
```

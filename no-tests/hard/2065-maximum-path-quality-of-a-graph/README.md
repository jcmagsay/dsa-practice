# 2065. Maximum Path Quality of a Graph

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-path-quality-of-a-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an undirected graph with n nodes numbered from 0 to n - 1 (inclusive). You are given a
0-indexed integer array values where values[i] is the value of the ith node. You are also given
a 0-indexed 2D integer array edges, where each edges[j] = [uj, vj, timej] indicates that there
is an undirected edge between the nodes uj and vj, and it takes timej seconds to travel between
the two nodes. Finally, you are given an integer maxTime.

A valid path in the graph is any path that starts at node 0, ends at node 0, and takes at most
maxTime seconds to complete. You may visit the same node multiple times. The quality of a valid
path is the sum of the values of the unique nodes visited in the path (each node's value is
added at most once to the sum).

Return the maximum quality of a valid path.

Note: There are at most four edges connected to each node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2065
bun fullcheck 2065
```

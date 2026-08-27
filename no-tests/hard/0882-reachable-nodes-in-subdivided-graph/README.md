# 882. Reachable Nodes In Subdivided Graph

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an undirected graph (the "original graph") with n nodes labeled from 0 to n - 1.
You decide to subdivide each edge in the graph into a chain of nodes, with the number of new
nodes varying between each edge.

The graph is given as a 2D array of edges where edges[i] = [ui, vi, cnti] indicates that there
is an edge between nodes ui and vi in the original graph, and cnti is the total number of new
nodes that you will subdivide the edge into. Note that cnti == 0 means you will not subdivide
the edge.

To subdivide the edge [ui, vi], replace it with (cnti + 1) new edges and cnti new nodes. The
new nodes are x1, x2, ..., xcnti, and the new edges are [ui, x1], [x1, x2], [x2, x3], ...,
[xcnti-1, xcnti], [xcnti, vi].

In this new graph, you want to know how many nodes are reachable from the node 0, where a node
is reachable if the distance is maxMoves or less.

Given the original graph and maxMoves, return the number of nodes that are reachable from node
0 in the new graph.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 882
bun fullcheck 882
```

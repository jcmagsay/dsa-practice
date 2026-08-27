# 133. Clone Graph

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/clone-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a reference of a node in a connected undirected graph.
Return a deep copy (clone) of the graph.
Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors.

Test case format:

- For simplicity, each node's value is the same as the node's index (1-indexed).
  For example, the first node with val == 1, the second node with val == 2, and so on.
  The graph is represented in the test case using an adjacency list.

- An adjacency list is a collection of unordered lists used to represent a finite graph.
  Each list describes the set of neighbors of a node in the graph.

- The given node will always be the first node with val = 1. You must return the copy of
  the given node as a reference to the cloned graph.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 133
bun fullcheck 133
```

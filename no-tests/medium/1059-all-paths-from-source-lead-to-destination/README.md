# 1059. All Paths from Source Lead to Destination

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/all-paths-from-source-lead-to-destination/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the edges of a directed graph where edges[i] = [ai, bi] indicates there is an edge
between nodes ai and bi, and two nodes source and destination of this graph, determine
whether or not all paths starting from source eventually, end at destination, that is:

- At least one path exists from the source node to the destination node
- If a path exists from the source node to a node with no outgoing edges, then that node
  is equal to destination.
- The number of possible paths from source to destination is a finite number.

Return true if and only if all roads from source lead to destination.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1059
bun fullcheck 1059
```

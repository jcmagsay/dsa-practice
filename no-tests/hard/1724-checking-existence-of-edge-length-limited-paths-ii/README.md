# 1724. Checking Existence of Edge Length Limited Paths II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An undirected graph of n nodes is defined by edgeList, where edgeList[i] = [ui, vi, disi]
denotes an edge between nodes ui and vi with distance disi. Note that there may be multiple
edges between two nodes, and the graph may not be connected.

Implement the DistanceLimitedPathsExist class:

- DistanceLimitedPathsExist(int n, int[][] edgeList) Initializes the class with an
  undirected graph.
- boolean query(int p, int q, int limit) Returns true if there exists a path from p to q
  such that each edge on the path has a distance strictly less than limit, and otherwise
  false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1724
bun fullcheck 1724
```

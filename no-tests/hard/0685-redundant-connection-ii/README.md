# 685. Redundant Connection II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/redundant-connection-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In this problem, a rooted tree is a directed graph such that, there is exactly one node
(the root) for which all other nodes are descendants of this node, plus every node has
exactly one parent, except for the root node which has no parents.

The given input is a directed graph that started as a rooted tree with n nodes (with
distinct values from 1 to n), with one additional directed edge added. The added edge
has two different vertices chosen from 1 to n, and was not an edge that already existed.

The resulting graph is given as a 2D-array of edges. Each element of edges is a pair
[ui, vi] that represents a directed edge connecting nodes ui and vi, where ui is a parent
of child vi.

Return an edge that can be removed so that the resulting graph is a rooted tree of n
nodes. If there are multiple answers, return the answer that occurs last in the given 2D-array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 685
bun fullcheck 685
```

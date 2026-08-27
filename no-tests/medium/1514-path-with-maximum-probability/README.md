# 1514. Path with Maximum Probability

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/path-with-maximum-probability/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an undirected weighted graph of n nodes (0-indexed), represented by an edge list
where edges[i] = [a, b] is an undirected edge connecting the nodes a and b with a probability
of success of traversing that edge succProb[i].

Given two nodes start and end, find the path with the maximum probability of success to go from
start to end and return its success probability.

If there is no path from start to end, return 0. Your answer will be accepted if it differs from
the correct answer by at most 1e-5.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1514
bun fullcheck 1514
```

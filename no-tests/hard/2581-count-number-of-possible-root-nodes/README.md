# 2581. Count Number of Possible Root Nodes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-number-of-possible-root-nodes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice has an undirected tree with n nodes labeled from 0 to n - 1. The tree is represented as a
2D integer array edges of length n - 1 where edges[i] = [ai, bi] indicates that there is an edge
between nodes ai and bi in the tree.

Alice wants Bob to find the root of the tree. She allows Bob to make several guesses about her
tree. In one guess, he does the following:

- Chooses two distinct integers u and v such that there exists an edge [u, v] in the tree.
- He tells Alice that u is the parent of v in the tree.

Bob's guesses are represented by a 2D integer array guesses where guesses[j] = [uj, vj] indicates
Bob guessed uj to be the parent of vj.

Alice being lazy, does not reply to each of Bob's guesses, but just says that at least k of his
guesses are true.

Given the 2D integer arrays edges, guesses and the integer k, return the number of possible
nodes that can be the root of Alice's tree. If there is no such tree, return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2581
bun fullcheck 2581
```

# 2476. Closest Nodes Queries in a Binary Search Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary search tree and an array queries of size n consisting of
positive integers.

Find a 2D array answer of size n where answer[i] = [mini, maxi]:

- mini is the largest value in the tree that is smaller than or equal to queries[i]. If a such
  value does not exist, add -1 instead.
- maxi is the smallest value in the tree that is greater than or equal to queries[i]. If a such
  value does not exist, add -1 instead.

Return the array answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2476
bun fullcheck 2476
```

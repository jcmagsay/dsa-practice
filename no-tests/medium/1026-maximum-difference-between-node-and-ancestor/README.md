# 1026. Maximum Difference Between Node and Ancestor

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree, find the maximum value v for which there exist different nodes
a and b where v = |a.val - b.val| and a is an ancestor of b.

A node a is an ancestor of b if either: any child of a is equal to b or any child of a is an
ancestor of b.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1026
bun fullcheck 1026
```

# 549. Binary Tree Longest Consecutive Sequence II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree, return the length of the longest consecutive path in the tree.

A consecutive path is a path where the values of the consecutive nodes in the path differ by one.
This path can be either increasing or decreasing.

- For example, [1,2,3,4] and [4,3,2,1] are both considered valid, but the path [1,2,4,3] is
  not valid.

On the other hand, the path can be in the child-Parent-child order, where not necessarily be
parent-child order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 549
bun fullcheck 549
```

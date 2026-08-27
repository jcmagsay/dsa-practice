# 1019. Next Greater Node In Linked List

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/next-greater-node-in-linked-list/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the head of a linked list with n nodes.

For each node in the list, find the value of the next greater node. That is, for each node,
find the value of the first node that is next to it and has a strictly larger value than it.

Return an integer array answer where answer[i] is the value of the next greater node of the
ith node (1-indexed). If the ith node does not have a next greater node, set answer[i] = 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1019
bun fullcheck 1019
```

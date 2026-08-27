# 2181. Merge Nodes in Between Zeros

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/merge-nodes-in-between-zeros/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the head of a linked list, which contains a series of integers separated
by 0's. The beginning and end of the linked list will have Node.val == 0.

For every two consecutive 0's, merge all the nodes lying in between them into a single
node whose value is the sum of all the merged nodes. The modified list should not contain
any 0's.

Return the head of the modified linked list.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2181
bun fullcheck 2181
```

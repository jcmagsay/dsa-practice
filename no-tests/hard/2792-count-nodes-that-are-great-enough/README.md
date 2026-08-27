# 2792. Count Nodes That Are Great Enough

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-nodes-that-are-great-enough/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a root to a binary tree and an integer k. A node of this tree is called great
enough if the followings hold:

- Its subtree has at least k nodes.
- Its value is greater than the value of at least k nodes in its subtree.

Return the number of nodes in this tree that are great enough.

The node u is in the subtree of the node v, if u == v or v is an ancestor of u.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2792
bun fullcheck 2792
```

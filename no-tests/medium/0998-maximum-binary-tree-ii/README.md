# 998. Maximum Binary Tree II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-binary-tree-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A maximum tree is a tree where every node has a value greater than any other value
in its subtree.

You are given the root of a maximum binary tree and an integer val.

Just as in the previous problem, the given tree was constructed from a list a
(root = Construct(a)) recursively with the following Construct(a) routine:

- If a is empty, return null.
- Otherwise, let a[i] be the largest element of a. Create a root node with the value a[i].
- The left child of root will be Construct([a[0], a[1], ..., a[i - 1]]).
- The right child of root will be Construct([a[i + 1], a[i + 2], ..., a[a.length - 1]]).
- Return root.

Note that we were not given a directly, only a root node root = Construct(a).

Suppose b is a copy of a with the value val appended to it. It is guaranteed that b has
unique values.

Return Construct(b).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 998
bun fullcheck 998
```

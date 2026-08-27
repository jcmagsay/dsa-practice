# 993. Cousins in Binary Tree

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/cousins-in-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the root of a binary tree with unique values and the values of two different nodes of the
tree x and y, return true if the nodes corresponding to the values x and y in the tree are
cousins, or false otherwise.

Two nodes of a binary tree are cousins if they have the same depth with different parents.

Note that in a binary tree, the root node is at the depth 0, and children of each depth k node
are at the depth k + 1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 993
bun fullcheck 993
```

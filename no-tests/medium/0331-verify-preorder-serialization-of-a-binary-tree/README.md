# 331. Verify Preorder Serialization of a Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

One way to serialize a binary tree is to use preorder traversal. When we encounter a non-null
node, we record the node's value. If it is a null node, we record using a sentinel value such
as '#'.

For example, the above binary tree can be serialized to the string "9,3,4,#,#,1,#,#,2,#,6,#,#",
where '#' represents a null node.

Given a string of comma-separated values preorder, return true if it is a correct preorder
traversal serialization of a binary tree.

It is guaranteed that each comma-separated value in the string must be either an integer or
a character '#' representing null pointer.

You may assume that the input format is always valid.
For example, it could never contain two consecutive commas, such as "1,,3".
Note: You are not allowed to reconstruct the tree.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 331
bun fullcheck 331
```

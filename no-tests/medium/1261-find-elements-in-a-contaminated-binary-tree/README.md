# 1261. Find Elements in a Contaminated Binary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a binary tree with the following rules:

1. root.val == 0
2. For any treeNode:
3. If treeNode.val has a value x and treeNode.left != null,
   then treeNode.left.val == 2 * x + 1
4. If treeNode.val has a value x and treeNode.right != null,
   then treeNode.right.val == 2 * x + 2

Now the binary tree is contaminated, which means all treeNode.val have
been changed to -1.

Implement the FindElements class:

- FindElements(TreeNode* root) Initializes the object with a contaminated binary
  tree and recovers it.
- bool find(int target) Returns true if the target value exists in the recovered
  binary tree.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1261
bun fullcheck 1261
```

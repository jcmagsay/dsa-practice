# 617. Merge Two Binary Trees

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/merge-two-binary-trees/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two binary trees and imagine that when you put one
of them to cover the other, some nodes of the two trees
are overlapped while the others are not.

You need to merge them into a new binary tree.
The merge rule is that if two nodes overlap, then sum
node values up as the new value of the merged node.
Otherwise, the NOT null node will be used as the
node of new tree.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 617
bun fullcheck 617
```

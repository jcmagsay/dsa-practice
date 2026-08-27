# 1325. Delete Leaves With a Given Value

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/delete-leaves-with-a-given-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a binary tree root and an integer target, delete all the leaf nodes with value target.

Note that once you delete a leaf node with value target, if its parent node becomes a leaf
node and has the value target, it should also be deleted (you need to continue doing that
until you cannot).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1325
bun fullcheck 1325
```

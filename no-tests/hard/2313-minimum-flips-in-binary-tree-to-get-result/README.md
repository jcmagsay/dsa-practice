# 2313. Minimum Flips in Binary Tree to Get Result

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary tree with the following properties:

- Leaf nodes have either the value 0 or 1, representing false and true respectively.
- Non-leaf nodes have either the value 2, 3, 4, or 5, representing the boolean operations
  OR, AND, XOR, and NOT, respectively.

You are also given a boolean result, which is the desired result of the evaluation of the
root node.

The evaluation of a node is as follows:

- If the node is a leaf node, the evaluation is the value of the node, i.e. true or false.
- Otherwise, evaluate the node's children and apply the boolean operation of its value with
  the children's evaluations.

In one operation, you can flip a leaf node, which causes a false node to become true, and
a true node to become false.

Return the minimum number of operations that need to be performed such that the evaluation
of root yields result. It can be shown that there is always a way to achieve result.

A leaf node is a node that has zero children.

Note: NOT nodes have either a left child or a right child, but other non-leaf nodes have both
a left child and a right child.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2313
bun fullcheck 2313
```

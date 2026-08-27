# 1612. Check If Two Expression Trees are Equivalent

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A binary expression tree is a kind of binary tree used to represent arithmetic expressions.
Each node of a binary expression tree has either zero or two children. Leaf nodes (nodes
with 0 children) correspond to operands (variables), and internal nodes (nodes with two
children) correspond to the operators. In this problem, we only consider the '+' operator
(i.e. addition).

You are given the roots of two binary expression trees, root1 and root2. Return true if
the two binary expression trees are equivalent. Otherwise, return false.

Two binary expression trees are equivalent if they evaluate to the same value regardless
of what the variables are set to.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1612
bun fullcheck 1612
```

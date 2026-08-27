# 666. Path Sum IV

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/path-sum-iv/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

If the depth of a tree is smaller than 5, then this tree can be represented by an array
of three-digit integers. You are given an ascending array nums consisting of three-digit
integers representing a binary tree with a depth smaller than 5, where for each integer:

- The hundreds digit represents the depth d of this node, where 1 <= d <= 4.
- The tens digit represents the position p of this node within its level, where 1 <= p <= 8,
  corresponding to its position in a full binary tree.
- The units digit represents the value v of this node, where 0 <= v <= 9.

Return the sum of all paths from the root towards the leaves.

It is guaranteed that the given array represents a valid connected binary tree.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 666
bun fullcheck 666
```

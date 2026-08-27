# 988. Smallest String Starting From Leaf

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/smallest-string-starting-from-leaf/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the root of a binary tree where each node has a value in the range [0, 25]
representing the letters 'a' to 'z'.

Return the lexicographically smallest string that starts at a leaf of this tree and ends
at the root.

As a reminder, any shorter prefix of a string is lexicographically smaller.

For example, "ab" is lexicographically smaller than "aba".

A leaf of a node is a node that has no children.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 988
bun fullcheck 988
```

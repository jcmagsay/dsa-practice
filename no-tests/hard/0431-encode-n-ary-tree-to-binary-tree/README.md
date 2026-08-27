# 431. Encode N-ary Tree to Binary Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design an algorithm to encode an N-ary tree into a binary tree and decode the binary tree
to get the original N-ary tree. An N-ary tree is a rooted tree in which each node has no
more than N children. Similarly, a binary tree is a rooted tree in which each node has no
more than 2 children. There is no restriction on how your encode/decode algorithm should
work. You just need to ensure that an N-ary tree can be encoded to a binary tree and this
binary tree can be decoded to the original N-nary tree structure.

Nary-Tree input serialization is represented in their level order traversal, each group
of children is separated by the null value (See following example).

For example, you may encode the following 3-ary tree to a binary tree in this way:

- Input: root = [1,null,3,2,4,null,5,6]

Note that the above is just an example which might or might not work. You do not necessarily
need to follow this format, so please be creative and come up with different approaches yourself.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 431
bun fullcheck 431
```

# 2791. Count Paths That Can Form a Palindrome in a Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a tree (i.e. a connected, undirected graph that has no cycles) rooted at node
0 consisting of n nodes numbered from 0 to n - 1. The tree is represented by a 0-indexed
array parent of size n, where parent[i] is the parent of node i. Since node 0 is the root,
parent[0] == -1.

You are also given a string s of length n, where s[i] is the character assigned to the edge
between i and parent[i]. s[0] can be ignored.

Return the number of pairs of nodes (u, v) such that u < v and the characters assigned to edges
on the path from u to v can be rearranged to form a palindrome.

A string is a palindrome when it reads the same backwards as forwards.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2791
bun fullcheck 2791
```

# 1938. Maximum Genetic Difference Query

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-genetic-difference-query/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a rooted tree consisting of n nodes numbered 0 to n - 1. Each node's number denotes
its unique genetic value (i.e. the genetic value of node x is x). The genetic difference
between two genetic values is defined as the bitwise-XOR of their values. You are given
the integer array parents, where parents[i] is the parent for node i. If node x is the root
of the tree, then parents[x] == -1.

You are also given the array queries where queries[i] = [nodei, vali]. For each query i,
find the maximum genetic difference between vali and pi, where pi is the genetic value of
any node that is on the path between nodei and the root (including nodei and the root).
More formally, you want to maximize vali XOR pi.

Return an array ans where ans[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1938
bun fullcheck 1938
```

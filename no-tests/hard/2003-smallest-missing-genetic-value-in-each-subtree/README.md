# 2003. Smallest Missing Genetic Value in Each Subtree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a family tree rooted at 0 consisting of n nodes numbered 0 to n - 1. You are given a
0-indexed integer array parents, where parents[i] is the parent for node i. Since node 0 is
the root, parents[0] == -1.

There are 105 genetic values, each represented by an integer in the inclusive range [1, 105].
You are given a 0-indexed integer array nums, where nums[i] is a distinct genetic value for
node i.

Return an array ans of length n where ans[i] is the smallest genetic value that is missing
from the subtree rooted at node i.

The subtree rooted at a node x contains node x and all of its descendant nodes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2003
bun fullcheck 2003
```

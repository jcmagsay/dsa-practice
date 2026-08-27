# 526. Beautiful Arrangement

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/beautiful-arrangement/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Suppose you have n integers labeled 1 through n. A permutation of those n integers perm
(1-indexed) is considered a beautiful arrangement if for every i (1 <= i <= n), either
of the following is true:

- perm[i] is divisible by i.
- i is divisible by perm[i].

Given an integer n, return the number of the beautiful arrangements that you can construct.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 526
bun fullcheck 526
```

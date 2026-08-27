# 886. Possible Bipartition

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/possible-bipartition/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We want to split a group of n people (labeled from 1 to n) into two groups of any size.
Each person may dislike some other people, and they should not go into the same group.

Given the integer n and the array dislikes where dislikes[i] = [ai, bi] indicates that
the person labeled ai does not like the person labeled bi, return true if it is possible
to split everyone into two groups in this way.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 886
bun fullcheck 886
```

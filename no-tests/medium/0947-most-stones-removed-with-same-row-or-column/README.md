# 947. Most Stones Removed with Same Row or Column

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

On a 2D plane, we place n stones at some integer coordinate points. Each coordinate point may
have at most one stone.

A stone can be removed if it shares either the same row or the same column as another stone
that has not been removed.

Given an array stones of length n where stones[i] = [xi, yi] represents the location of the
ith stone, return the largest possible number of stones that can be removed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 947
bun fullcheck 947
```

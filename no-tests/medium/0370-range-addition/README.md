# 370. Range Addition

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/range-addition/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer length and an array updates where
updates[i] = [startIdxi, endIdxi, inci].

You have an array arr of length length with all zeros, and you have some operation
to apply on arr. In the ith operation, you should increment all the elements
arr[startIdxi], arr[startIdxi + 1], ..., arr[endIdxi] by inci.

Return arr after applying all the updates.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 370
bun fullcheck 370
```

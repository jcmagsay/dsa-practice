# 1735. Count Ways to Make Array With Product

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-ways-to-make-array-with-product/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array, queries. For each queries[i], where queries[i] = [ni, ki],
find the number of different ways you can place positive integers into an array of size ni
such that the product of the integers is ki. As the number of ways may be too large, the
answer to the ith query is the number of ways modulo 109 + 7.

Return an integer array answer where answer.length == queries.length, and answer[i] is the
answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1735
bun fullcheck 1735
```

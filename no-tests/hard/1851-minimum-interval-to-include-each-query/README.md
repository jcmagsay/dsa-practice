# 1851. Minimum Interval to Include Each Query

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-interval-to-include-each-query/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array intervals, where intervals[i] = [lefti, righti] describes
the ith interval starting at lefti and ending at righti (inclusive). The size of an interval
is defined as the number of integers it contains, or more formally righti - lefti + 1.

You are also given an integer array queries. The answer to the jth query is the size of the
smallest interval i such that lefti <= queries[j] <= righti. If no such interval exists,
the answer is -1.

Return an array containing the answers to the queries.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1851
bun fullcheck 1851
```

# 3160. Find the Number of Distinct Colors Among the Balls

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer limit and a 2D array queries of size n x 2.

There are limit + 1 balls with distinct labels in the range [0, limit]. Initially,
all balls are uncolored. For every query in queries that is of the form [x, y],
you mark ball x with the color y. After each query, you need to find the number
of distinct colors among the balls.

Return an array result of length n, where result[i] denotes the number of distinct
colors after ith query.

Note that when answering a query, lack of a color will not be considered as a color.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3160
bun fullcheck 3160
```

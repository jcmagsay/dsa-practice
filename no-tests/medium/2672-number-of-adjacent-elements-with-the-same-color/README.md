# 2672. Number of Adjacent Elements With the Same Color

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n representing an array colors of length n where all elements
are set to 0's meaning uncolored. You are also given a 2D integer array queries where
queries[i] = [indexi, colori]. For the ith query:

- Set colors[indexi] to colori.
- Count the number of adjacent pairs in colors which have the same color (regardless of colori).

Return an array answer of the same length as queries where answer[i] is the answer to the ith
query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2672
bun fullcheck 2672
```

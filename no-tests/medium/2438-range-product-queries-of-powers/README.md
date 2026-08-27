# 2438. Range Product Queries of Powers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/range-product-queries-of-powers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer n, there exists a 0-indexed array called powers, composed of the
minimum number of powers of 2 that sum to n. The array is sorted in non-decreasing order,
and there is only one way to form the array.

You are also given a 0-indexed 2D integer array queries, where queries[i] = [lefti, righti].
Each queries[i] represents a query where you have to find the product of all powers[j] with
lefti <= j <= righti.

Return an array answers, equal in length to queries, where answers[i] is the answer to the
ith query. Since the answer to the ith query may be too large, each answers[i] should be
returned modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2438
bun fullcheck 2438
```

# 2070. Most Beautiful Item for Each Query

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/most-beautiful-item-for-each-query/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array items where items[i] = [pricei, beautyi] denotes the price and
beauty of an item respectively.

You are also given a 0-indexed integer array queries. For each queries[j], you want to determine
the maximum beauty of an item whose price is less than or equal to queries[j]. If no such item
exists, then the answer to this query is 0.

Return an array answer of the same length as queries where answer[j] is the answer to the jth
query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2070
bun fullcheck 2070
```

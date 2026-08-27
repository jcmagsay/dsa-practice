# 1409. Queries on a Permutation With Key

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/queries-on-a-permutation-with-key/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the array queries of positive integers between 1 and m, you have to process all
queries[i] (from i=0 to i=queries.length-1) according to the following rules:

- In the beginning, you have the permutation P=[1,2,3,...,m].
- For the current i, find the position of queries[i] in the permutation P (indexing from 0)
  and then move this at the beginning of the permutation P. Notice that the position of
  queries[i] in P is the result for queries[i].

Return an array containing the result for the given queries.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1409
bun fullcheck 1409
```

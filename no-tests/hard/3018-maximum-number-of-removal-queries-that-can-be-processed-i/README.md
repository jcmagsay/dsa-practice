# 3018. Maximum Number of Removal Queries That Can Be Processed I

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums and a 0-indexed array queries.

You can do the following operation at the beginning at most once:

- Replace nums with a subsequence of nums.

We start processing queries in the given order; for each query, we do the following:

- If the first and the last element of nums is less than queries[i], the processing of
  queries ends.
- Otherwise, we choose either the first or the last element of nums if it is greater
  than or equal to queries[i], and we remove the chosen element from nums.

Return the maximum number of queries that can be processed by doing the operation optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3018
bun fullcheck 3018
```

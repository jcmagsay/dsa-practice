# 2343. Query Kth Smallest Trimmed Number

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/query-kth-smallest-trimmed-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array of strings nums, where each string is of equal length
and consists of only digits.

You are also given a 0-indexed 2D integer array queries where queries[i] = [ki, trimi].
For each queries[i], you need to:

- Trim each number in nums to its rightmost trimi digits.
- Determine the index of the kith smallest trimmed number in nums. If two trimmed numbers
  are equal, the number with the lower index is considered to be smaller.
- Reset each number in nums to its original length.

Return an array answer of the same length as queries, where answer[i] is the answer to
the ith query.

Note:

- To trim to the rightmost x digits means to keep removing the leftmost digit, until only
  x digits remain.
- Strings in nums may contain leading zeros.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2343
bun fullcheck 2343
```

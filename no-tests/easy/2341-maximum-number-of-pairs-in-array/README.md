# 2341. Maximum Number of Pairs in Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-pairs-in-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. In one operation, you may do the following:

- Choose two integers in nums that are equal.
- Remove both integers from nums, forming a pair.

The operation is done on nums as many times as possible.

Return a 0-indexed integer array answer of size 2 where answer[0] is the number of pairs that
are formed and answer[1] is the number of leftover integers in nums after doing the operation
as many times as possible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2341
bun fullcheck 2341
```

# 2382. Maximum Segment Sum After Removals

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-segment-sum-after-removals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums and removeQueries, both of length n. For
the ith query, the element in nums at the index removeQueries[i] is removed, splitting
nums into different segments.

A segment is a contiguous sequence of positive integers in nums. A segment sum is the sum
of every element in a segment.

Return an integer array answer, of length n, where answer[i] is the maximum segment sum after
applying the ith removal.

Note: The same index will not be removed more than once.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2382
bun fullcheck 2382
```

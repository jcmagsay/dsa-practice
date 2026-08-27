# 228. Summary Ranges

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/summary-ranges/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a sorted unique integer array nums.

A range [a,b] is the set of all integers from a to b (inclusive).

Return the smallest sorted list of ranges that cover all the numbers in the
array exactly. That is, each element of nums is covered by exactly one of
the ranges, and there is no integer x such that x is in one of the ranges
but not in nums.

Each range [a,b] in the list should be output as:

- "a->b" if a != b
- "a" if a == b

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 228
bun fullcheck 228
```

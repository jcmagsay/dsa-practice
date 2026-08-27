# 1891. Cutting Ribbons

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/cutting-ribbons/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array ribbons, where ribbons[i] represents the length of the ith
ribbon, and an integer k. You may cut any of the ribbons into any number of segments of
positive integer lengths, or perform no cuts at all.

- For example, if you have a ribbon of length 4, you can:
  - Keep the ribbon of length 4,
  - Cut it into one ribbon of length 3 and one ribbon of length 1,
  - Cut it into two ribbons of length 2,
  - Cut it into one ribbon of length 2 and two ribbons of length 1, or
  - Cut it into four ribbons of length 1.

Your task is to determine the maximum length of ribbon, x, that allows you to cut at least
k ribbons, each of length x. You can discard any leftover ribbon from the cuts. If it is
impossible to cut k ribbons of the same length, return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1891
bun fullcheck 1891
```

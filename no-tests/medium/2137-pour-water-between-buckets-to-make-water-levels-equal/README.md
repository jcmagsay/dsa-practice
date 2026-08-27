# 2137. Pour Water Between Buckets to Make Water Levels Equal

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n buckets each containing some gallons of water in it, represented by a 0-indexed
integer array buckets, where the ith bucket contains buckets[i] gallons of water. You are
also given an integer loss.

You want to make the amount of water in each bucket equal. You can pour any amount of water
from one bucket to another bucket (not necessarily an integer). However, every time you
pour k gallons of water, you spill loss percent of k.

Return the maximum amount of water in each bucket after making the amount of water equal.
Answers within 10-5 of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2137
bun fullcheck 2137
```

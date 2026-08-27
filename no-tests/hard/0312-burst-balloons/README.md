# 312. Burst Balloons

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/burst-balloons/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given n balloons, indexed from 0 to n - 1. Each balloon is painted with a number
on it represented by an array nums. You are asked to burst all the balloons.

If you burst the ith balloon, you will get nums[i - 1] * nums[i] * nums[i + 1] coins.
If i - 1 or i + 1 goes out of bounds of the array, then treat it as if there is a
balloon with a 1 painted on it.

Return the maximum coins you can collect by bursting the balloons wisely.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 312
bun fullcheck 312
```

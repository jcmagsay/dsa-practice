# 1803. Count Pairs With XOR in a Range

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a (0-indexed) integer array nums and two integers low and high, return the number
of nice pairs.

A nice pair is a pair (i, j) where 0 <= i < j < nums.length and low <= (nums[i] XOR
nums[j]) <= high.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1803
bun fullcheck 1803
```

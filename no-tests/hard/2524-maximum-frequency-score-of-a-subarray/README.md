# 2524. Maximum Frequency Score of a Subarray

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums and a positive integer k.

The frequency score of an array is the sum of the distinct values in the array raised to
the power of their frequencies, taking the sum modulo 109 + 7.

- For example, the frequency score of the array [5,4,5,7,4,4] is (43 + 52 + 71) modulo
  (109 + 7) = 96.

Return the maximum frequency score of a subarray of size k in nums. You should maximize
the value under the modulo and not the actual value.

A subarray is a contiguous part of an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2524
bun fullcheck 2524
```

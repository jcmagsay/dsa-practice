# 1283. Find the Smallest Divisor Given a Threshold

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers nums and an integer threshold, we will choose a positive integer
divisor, divide all the array by it, and sum the division's result. Find the smallest divisor
such that the result mentioned above is less than or equal to threshold.

Each result of the division is rounded to the nearest integer greater than or equal to that
element. (For example: 7/3 = 3 and 10/2 = 5).

The test cases are generated so that there will be an answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1283
bun fullcheck 1283
```

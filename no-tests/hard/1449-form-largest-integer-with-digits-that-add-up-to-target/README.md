# 1449. Form Largest Integer With Digits That Add up to Target

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers cost and an integer target, return the maximum integer you can
paint under the following rules:

- The cost of painting a digit (i + 1) is given by cost[i] (0-indexed).
- The total cost used must be equal to target.
- The integer does not have 0 digits.

Since the answer may be very large, return it as a string. If there is no way to paint any
integer given the condition, return "0".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1449
bun fullcheck 1449
```

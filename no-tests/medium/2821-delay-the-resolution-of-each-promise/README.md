# 2821. Delay the Resolution of Each Promise

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/delay-the-resolution-of-each-promise/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array functions and a number ms, return a new array of functions.

- functions is an array of functions that return promises.
- ms represents the delay duration in milliseconds. It determines the amount of time to wait
  before resolving or rejecting each promise in the new array.

Each function in the new array should return a promise that resolves or rejects after an
additional delay of ms milliseconds, preserving the order of the original functions array.

The delayAll function should ensure that each promise from functions is executed with a
delay, forming the new array of functions returning delayed promises.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2821
bun fullcheck 2821
```

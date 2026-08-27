# 2637. Promise Time Limit

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/promise-time-limit/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an asynchronous function fn and a time t in milliseconds, return a new time limited
version of the input function. fn takes arguments provided to the time limited function.

The time limited function should follow these rules:

- If the fn completes within the time limit of t milliseconds, the time limited function
  should resolve with the result.
- If the execution of the fn exceeds the time limit, the time limited function should
  reject with the string "Time Limit Exceeded".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2637
bun fullcheck 2637
```

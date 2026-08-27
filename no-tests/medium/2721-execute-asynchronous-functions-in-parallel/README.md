# 2721. Execute Asynchronous Functions in Parallel

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of asynchronous functions functions, return a new promise promise.
Each function in the array accepts no arguments and returns a promise. All the
promises should be executed in parallel.

promise resolves:

- When all the promises returned from functions were resolved successfully in
  parallel. The resolved value of promise should be an array of all the resolved
  values of promises in the same order as they were in the functions. The promise
  should resolve when all the asynchronous functions in the array have completed
  execution in parallel.

promise rejects:
When any of the promises returned from functions were rejected. promise should
also reject with the reason of the first rejection.

Please solve it without using the built-in Promise.all function.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2721
bun fullcheck 2721
```

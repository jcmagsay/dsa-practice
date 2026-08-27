# 2795. Parallel Execution of Promises for Individual Results Retrieval

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/parallel-execution-of-promises-for-individual-results-retrieval/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array functions, return a promise promise. functions is an array of functions that
return promises fnPromise. Each fnPromise can be resolved or rejected.

If fnPromise is resolved:

    obj = { status: "fulfilled", value: resolved value}

If fnPromise is rejected:

    obj = { status: "rejected", reason: reason of rejection (catched error message)}

The promise should resolve with an array of these objects obj. Each obj in the array should
correspond to the promises in the original array function, maintaining the same order.

Try to implement it without using the built-in method Promise.allSettled().

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2795
bun fullcheck 2795
```

# 3237. Alt and Tab Simulation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/alt-and-tab-simulation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n windows open numbered from 1 to n, we want to simulate using alt + tab to
navigate between the windows.

You are given an array windows which contains the initial order of the windows (the
first element is at the top and the last one is at the bottom).

You are also given an array queries where for each query, the window queries[i] is
brought to the top.

Return the final state of the array windows.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3237
bun fullcheck 3237
```

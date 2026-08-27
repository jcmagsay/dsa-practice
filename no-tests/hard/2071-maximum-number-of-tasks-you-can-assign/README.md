# 2071. Maximum Number of Tasks You Can Assign

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n tasks and m workers. Each task has a strength requirement stored in a 0-indexed
integer array tasks, with the ith task requiring tasks[i] strength to complete. The strength
of each worker is stored in a 0-indexed integer array workers, with the jth worker having
workers[j] strength. Each worker can only be assigned to a single task and must have a
strength greater than or equal to the task's strength requirement (i.e., workers[j] >= tasks[i]).

Additionally, you have pills magical pills that will increase a worker's strength by strength.
You can decide which workers receive the magical pills, however, you may only give each worker
at most one magical pill.

Given the 0-indexed integer arrays tasks and workers and the integers pills and strength,
return the maximum number of tasks that can be completed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2071
bun fullcheck 2071
```

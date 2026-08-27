# 2365. Task Scheduler II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/task-scheduler-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array of positive integers tasks, representing tasks that need
to be completed in order, where tasks[i] represents the type of the ith task.

You are also given a positive integer space, which represents the minimum number of days
that must pass after the completion of a task before another task of the same type can be
performed.

Each day, until all tasks have been completed, you must either:

- Complete the next task from tasks, or
- Take a break.

Return the minimum number of days needed to complete all tasks.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2365
bun fullcheck 2365
```

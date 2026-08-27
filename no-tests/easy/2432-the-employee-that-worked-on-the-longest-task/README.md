# 2432. The Employee That Worked on the Longest Task

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n employees, each with a unique id from 0 to n - 1.

You are given a 2D integer array logs where logs[i] = [idi, leaveTimei] where:

- idi is the id of the employee that worked on the ith task, and
- leaveTimei is the time at which the employee finished the ith task. All the values
  leaveTimei are unique.

Note that the ith task starts the moment right after the (i - 1)th task ends, and the 0th
task starts at time 0.

Return the id of the employee that worked the task with the longest time. If there is a tie
between two or more employees, return the smallest id among them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2432
bun fullcheck 2432
```

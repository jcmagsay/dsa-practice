# 3476. Maximize Profit from Task Assignment

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximize-profit-from-task-assignment/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array workers, where workers[i] represents the skill level of
the ith worker. You are also given a 2D integer array tasks, where:

- tasks[i][0] represents the skill requirement needed to complete the task.
- tasks[i][1] represents the profit earned from completing the task.

Each worker can complete at most one task, and they can only take a task if their skill
level is equal to the task's skill requirement. An additional worker joins today who can
take up any task, regardless of the skill requirement.

Return the maximum total profit that can be earned by optimally assigning the tasks to
the workers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3476
bun fullcheck 3476
```

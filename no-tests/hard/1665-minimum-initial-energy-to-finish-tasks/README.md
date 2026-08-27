# 1665. Minimum Initial Energy to Finish Tasks

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array tasks where tasks[i] = [actuali, minimumi]:

- actuali is the actual amount of energy you spend to finish the ith task.
- minimumi is the minimum amount of energy you require to begin the ith task.

For example, if the task is [10, 12] and your current energy is 11, you cannot start
this task. However, if your current energy is 13, you can complete this task, and your
energy will be 3 after finishing it.

You can finish the tasks in any order you like.

Return the minimum initial amount of energy you will need to finish all the tasks.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1665
bun fullcheck 1665
```

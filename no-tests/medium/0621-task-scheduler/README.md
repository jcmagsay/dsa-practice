# 621. Task Scheduler

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/task-scheduler/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of CPU tasks, each labeled with a letter from A to Z, and a number n.
Each CPU interval can be idle or allow the completion of one task. Tasks can be completed
in any order, but there's a constraint: there has to be a gap of at least n intervals
between two tasks with the same label.

Return the minimum number of CPU intervals required to complete all tasks.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 621
bun fullcheck 621
```

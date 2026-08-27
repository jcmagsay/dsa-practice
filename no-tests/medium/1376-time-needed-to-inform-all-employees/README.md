# 1376. Time Needed to Inform All Employees

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/time-needed-to-inform-all-employees/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A company has n employees with a unique ID for each employee from 0 to n - 1. The head
of the company is the one with headID.

Each employee has one direct manager given in the manager array where manager[i] is the
direct manager of the i-th employee, manager[headID] = -1. Also, it is guaranteed that
the subordination relationships have a tree structure.

The head of the company wants to inform all the company employees of an urgent piece of
news. He will inform his direct subordinates, and they will inform their subordinates,
and so on until all employees know about the urgent news.

The i-th employee needs informTime[i] minutes to inform all of his direct subordinates
(i.e., After informTime[i] minutes, all his direct subordinates can start spreading the news).

Return the number of minutes needed to inform all the employees about the urgent news.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1376
bun fullcheck 1376
```

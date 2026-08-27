# 1335. Minimum Difficulty of a Job Schedule

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You want to schedule a list of jobs in d days. Jobs are dependent (i.e To work on the ith job,
you have to finish all the jobs j where 0 <= j < i).

You have to finish at least one task every day. The difficulty of a job schedule is the sum of
difficulties of each day of the d days. The difficulty of a day is the maximum difficulty of a
job done on that day.

You are given an integer array jobDifficulty and an integer d. The difficulty of the ith job
is jobDifficulty[i].

Return the minimum difficulty of a job schedule. If you cannot find a schedule for the jobs
return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1335
bun fullcheck 1335
```

# 1723. Find Minimum Time to Finish All Jobs

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array jobs, where jobs[i] is the amount of time it takes to complete
the ith job.

There are k workers that you can assign jobs to. Each job should be assigned to exactly one
worker. The working time of a worker is the sum of the time it takes to complete all jobs
assigned to them. Your goal is to devise an optimal assignment such that the maximum working
time of any worker is minimized.

Return the minimum possible maximum working time of any assignment.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1723
bun fullcheck 1723
```

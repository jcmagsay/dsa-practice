# 2398. Maximum Number of Robots Within Budget

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-robots-within-budget/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n robots. You are given two 0-indexed integer arrays, chargeTimes and runningCosts,
both of length n. The ith robot costs chargeTimes[i] units to charge and costs runningCosts[i]
units to run. You are also given an integer budget.

The total cost of running k chosen robots is equal to max(chargeTimes) + k * sum(runningCosts),
where max(chargeTimes) is the largest charge cost among the k robots and sum(runningCosts) is
the sum of running costs among the k robots.

Return the maximum number of consecutive robots you can run such that the total cost does not
exceed budget.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2398
bun fullcheck 2398
```

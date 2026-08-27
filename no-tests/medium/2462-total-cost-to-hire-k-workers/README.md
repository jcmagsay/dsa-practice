# 2462. Total Cost to Hire K Workers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/total-cost-to-hire-k-workers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array costs where costs[i] is the cost of hiring
the ith worker.

You are also given two integers k and candidates. We want to hire exactly k workers
according to the following rules:

- You will run k sessions and hire exactly one worker in each session.
- In each hiring session, choose the worker with the lowest cost from either the first
  candidates workers or the last candidates workers. Break the tie by the smallest index.
  - For example, if costs = [3,2,7,7,1,2] and candidates = 2, then in the first hiring
    session, we will choose the 4th worker because they have the lowest cost [3,2,7,7,1,2].
  - In the second hiring session, we will choose 1st worker because they have the same
    lowest cost as 4th worker but they have the smallest index [3,2,7,7,2]. Please note
    that the indexing may be changed in the process.
- If there are fewer than candidates workers remaining, choose the worker with the lowest
  cost among them. Break the tie by the smallest index.
- A worker can only be chosen once.

Return the total cost to hire exactly k workers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2462
bun fullcheck 2462
```

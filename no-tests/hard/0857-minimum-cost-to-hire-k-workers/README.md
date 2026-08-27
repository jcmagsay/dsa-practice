# 857. Minimum Cost to Hire K Workers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n workers. You are given two integer arrays quality and wage where quality[i] is the
quality of the ith worker and wage[i] is the minimum wage expectation for the ith worker.

We want to hire exactly k workers to form a paid group. To hire a group of k workers, we must
pay them according to the following rules:

1. Every worker in the paid group must be paid at least their minimum wage expectation.
2. In the group, each worker's pay must be directly proportional to their quality. This means
   if a worker’s quality is double that of another worker in the group, then they must be paid
   twice as much as the other worker.

Given the integer k, return the least amount of money needed to form a paid group satisfying
the above conditions. Answers within 10-5 of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 857
bun fullcheck 857
```

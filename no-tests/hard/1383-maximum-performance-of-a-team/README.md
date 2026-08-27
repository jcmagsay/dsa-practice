# 1383. Maximum Performance of a Team

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-performance-of-a-team/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers n and k and two integer arrays speed and efficiency both of length n.
There are n engineers numbered from 1 to n. speed[i] and efficiency[i] represent the speed and
efficiency of the ith engineer respectively.

Choose at most k different engineers out of the n engineers to form a team with the maximum
performance.

The performance of a team is the sum of its engineers' speeds multiplied by the minimum
efficiency among its engineers.

Return the maximum performance of this team. Since the answer can be a huge number, return it
modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1383
bun fullcheck 1383
```

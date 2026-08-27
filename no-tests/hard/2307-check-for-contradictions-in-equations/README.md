# 2307. Check for Contradictions in Equations

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/check-for-contradictions-in-equations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D array of strings equations and an array of real numbers values, where
equations[i] = [Ai, Bi] and values[i] means that Ai / Bi = values[i].

Determine if there exists a contradiction in the equations. Return true if there is a
contradiction, or false otherwise.

Note:

- When checking if two numbers are equal, check that their absolute difference is less than 10-5.
- The testcases are generated such that there are no cases targeting precision, i.e. using double
  is enough to solve the problem.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2307
bun fullcheck 2307
```

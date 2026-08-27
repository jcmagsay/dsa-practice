# 1936. Add Minimum Number of Rungs

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/add-minimum-number-of-rungs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a strictly increasing integer array rungs that represents the height of rungs
on a ladder. You are currently on the floor at height 0, and you want to reach the last rung.

You are also given an integer dist. You can only climb to the next highest rung if the
distance between where you are currently at (the floor or on a rung) and the next rung is
at most dist. You are able to insert rungs at any positive integer height if a rung is not
already there.

Return the minimum number of rungs that must be added to the ladder in order for you to climb
to the last rung.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1936
bun fullcheck 1936
```

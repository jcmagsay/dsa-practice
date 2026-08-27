# 1854. Maximum Population Year

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-population-year/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array logs where each logs[i] = [birthi, deathi] indicates the
birth and death years of the ith person.

The population of some year x is the number of people alive during that year. The ith person
is counted in year x's population if x is in the inclusive range [birthi, deathi - 1]. Note
that the person is not counted in the year that they die.

Return the earliest year with the maximum population.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1854
bun fullcheck 1854
```

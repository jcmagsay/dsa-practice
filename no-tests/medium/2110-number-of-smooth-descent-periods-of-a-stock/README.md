# 2110. Number of Smooth Descent Periods of a Stock

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array prices representing the daily price history of a stock,
where prices[i] is the stock price on the ith day.

A smooth descent period of a stock consists of one or more contiguous days such that the
price on each day is lower than the price on the preceding day by exactly 1. The first
day of the period is exempted from this rule.

Return the number of smooth descent periods.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2110
bun fullcheck 2110
```

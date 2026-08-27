# 1742. Maximum Number of Balls in a Box

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-balls-in-a-box/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are working in a ball factory where you have n balls numbered from lowLimit up to
highLimit inclusive (i.e., n == highLimit - lowLimit + 1), and an infinite number of
boxes numbered from 1 to infinity.

Your job at this factory is to put each ball in the box with a number equal to the sum
of digits of the ball's number. For example, the ball number 321 will be put in the
box number 3 + 2 + 1 = 6 and the ball number 10 will be put in the box number 1 + 0 = 1.

Given two integers lowLimit and highLimit, return the number of balls in the box with
the most balls.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1742
bun fullcheck 1742
```

# 2400. Number of Ways to Reach a Position After Exactly k Steps

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two positive integers startPos and endPos. Initially, you are standing at
position startPos on an infinite number line. With one step, you can move either one position
to the left, or one position to the right.

Given a positive integer k, return the number of different ways to reach the position endPos
starting from startPos, such that you perform exactly k steps. Since the answer may be very
large, return it modulo 109 + 7.

Two ways are considered different if the order of the steps made is not exactly the same.

Note that the number line includes negative integers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2400
bun fullcheck 2400
```

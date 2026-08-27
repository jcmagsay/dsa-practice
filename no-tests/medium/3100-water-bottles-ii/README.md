# 3100. Water Bottles II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/water-bottles-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers numBottles and numExchange.

numBottles represents the number of full water bottles that you initially have. In one
operation, you can perform one of the following operations:

- Drink any number of full water bottles turning them into empty bottles.
- Exchange numExchange empty bottles with one full water bottle. Then, increase
  numExchange by one.

Note that you cannot exchange multiple batches of empty bottles for the same value of
numExchange. For example, if numBottles == 3 and numExchange == 1, you cannot exchange
3 empty water bottles for 3 full bottles.

Return the maximum number of water bottles you can drink.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3100
bun fullcheck 3100
```

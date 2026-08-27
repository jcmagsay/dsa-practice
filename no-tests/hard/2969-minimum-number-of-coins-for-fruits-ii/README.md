# 2969. Minimum Number of Coins for Fruits II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are at a fruit market with different types of exotic fruits on display.

You are given a 1-indexed array prices, where prices[i] denotes the number of coins
needed to purchase the ith fruit.

The fruit market has the following offer:

- If you purchase the ith fruit at prices[i] coins, you can get the next i fruits for free.

Note that even if you can take fruit j for free, you can still purchase it for prices[j]
coins to receive a new offer.

Return the minimum number of coins needed to acquire all the fruits.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2969
bun fullcheck 2969
```

# 121. Best Time to Buy and Sell Stock

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array prices where prices[i] is the price of a given stock
on the ith day.

You want to maximize your profit by choosing a single day to buy one stock
and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you
cannot achieve any profit, return 0.

## Input constraints

- `1 <= prices.length <= 10^5`
- `0 <= prices[i] <= 10^4`

## Examples

### Obvious cases

**maximum later sale**

- Input arguments: `[[7,1,5,3,6,4]]`
- Expected: `5`

**Why this is correct:** Buying on index `1` at `1` and selling on index `4` at `6` gives `6 - 1 = 5`, the largest forward difference.

### Edge and outlier cases

**falling prices**

- Input arguments: `[[7,6,4,3,1]]`
- Expected: `0`

**Why this is correct:** Every later sale price is no greater than its earlier buy price, so `max(sell - buy, 0) = 0`.

**one day**

- Input arguments: `[[5]]`
- Expected: `0`

**Why this is correct:** Every later sale price is no greater than its earlier buy price, so `max(sell - buy, 0) = 0`.

**late minimum**

- Input arguments: `[[2,4,1,8]]`
- Expected: `7`

**Why this is correct:** Buying on index `2` at `1` and selling on index `3` at `8` gives `8 - 1 = 7`, the largest forward difference.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 121
bun fullcheck 121
```

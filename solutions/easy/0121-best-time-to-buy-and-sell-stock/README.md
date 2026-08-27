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

**steadily rising prices**

- Input arguments: `[[1,2,3,4,5]]`
- Expected: `4`

**Why this is correct:** Buying on index `0` at `1` and selling on index `4` at `5` gives `5 - 1 = 4`, the largest forward difference.

**two-day profit**

- Input arguments: `[[2,9]]`
- Expected: `7`

**Why this is correct:** Buying on index `0` at `2` and selling on index `1` at `9` gives `9 - 2 = 7`, the largest forward difference.

**best valley precedes later peak**

- Input arguments: `[[3,2,6,5,0,3]]`
- Expected: `4`

**Why this is correct:** Buying on index `1` at `2` and selling on index `2` at `6` gives `6 - 2 = 4`, the largest forward difference.

**small repeated opportunity**

- Input arguments: `[[2,1,2,0,1]]`
- Expected: `1`

**Why this is correct:** Buying on index `1` at `1` and selling on index `2` at `2` gives `2 - 1 = 1`, the largest forward difference.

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

**equal prices**

- Input arguments: `[[5,5,5,5]]`
- Expected: `0`

**Why this is correct:** Every later sale price is no greater than its earlier buy price, so `max(sell - buy, 0) = 0`.

**minimum then maximum allowed price**

- Input arguments: `[[0,10000]]`
- Expected: `10000`

**Why this is correct:** Buying on index `0` at `0` and selling on index `1` at `10000` gives `10000 - 0 = 10000`, the largest forward difference.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 121
bun fullcheck 121
bun perfcheck 121
```

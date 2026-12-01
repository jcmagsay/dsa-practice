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

## Examples and test coverage

### Lite · core behavior

- **maximum later sale**
  - Input: `[[7,1,5,3,6,4]]`
  - Expected: `5`
- **steadily rising prices**
  - Input: `[[1,2,3,4,5]]`
  - Expected: `4`
- **two-day profit**
  - Input: `[[2,9]]`
  - Expected: `7`
- **best valley precedes later peak**
  - Input: `[[3,2,6,5,0,3]]`
  - Expected: `4`
- **small repeated opportunity**
  - Input: `[[2,1,2,0,1]]`
  - Expected: `1`

### Hard · edge and outlier behavior

- **falling prices**
  - Input: `[[7,6,4,3,1]]`
  - Expected: `0`
- **one day**
  - Input: `[[5]]`
  - Expected: `0`
- **late minimum**
  - Input: `[[2,4,1,8]]`
  - Expected: `7`
- **equal prices**
  - Input: `[[5,5,5,5]]`
  - Expected: `0`
- **minimum then maximum allowed price**
  - Input: `[[0,10000]]`
  - Expected: `10000`

### Performance · O(n)

- scans maximum-length falling prices (n = 100,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 121
bun hard 121
bun perf 121
bun full 121
```

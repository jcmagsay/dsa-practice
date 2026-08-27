# 2431. Maximize Total Tastiness of Purchased Fruits

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two non-negative integer arrays price and tastiness, both arrays have the same
length n. You are also given two non-negative integers maxAmount and maxCoupons.

For every integer i in range [0, n - 1]:

- price[i] describes the price of ith fruit.
- tastiness[i] describes the tastiness of ith fruit.

You want to purchase some fruits such that total tastiness is maximized and the total price
does not exceed maxAmount.

Additionally, you can use a coupon to purchase fruit for half of its price (rounded down to
the closest integer). You can use at most maxCoupons of such coupons.

Return the maximum total tastiness that can be purchased.

Note that:

- You can purchase each fruit at most once.
- You can use coupons on some fruit at most once.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2431
bun fullcheck 2431
```

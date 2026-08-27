# 1475. Final Prices With a Special Discount in a Shop

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the array prices where prices[i] is the price of the ith item in a shop.
There is a special discount for items in the shop, if you buy the ith item,
then you will receive a discount equivalent to prices[j] where j is the minimum
index such that j > i and prices[j] <= prices[i], otherwise, you will not receive
any discount at all.

Return an array where the ith element is the final price you will pay for the ith
item of the shop considering the special discount.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1475
bun fullcheck 1475
```

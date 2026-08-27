# 638. Shopping Offers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/shopping-offers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In LeetCode Store, there are n items to sell. Each item has a price. However, there are
some special offers, and a special offer consists of one or more different kinds of items
with a sale price.

You are given an integer array price where price[i] is the price of the ith item, and an
integer array needs where needs[i] is the number of pieces of the ith item you want to buy.

You are also given an array special where special[i] is of size n + 1 where special[i][j]
is the number of pieces of the jth item in the ith offer and special[i][n] (i.e., the last
integer in the array) is the price of the ith offer.

Return the lowest price you have to pay for exactly certain items as given, where you could
make optimal use of the special offers. You are not allowed to buy more items than you want,
even if that would lower the overall price. You could use any of the special offers as many
times as you want.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 638
bun fullcheck 638
```

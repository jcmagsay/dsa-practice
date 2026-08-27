# 2806. Account Balance After Rounded Purchase

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/account-balance-after-rounded-purchase/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Initially, you have a bank account balance of 100 dollars.

You are given an integer purchaseAmount representing the amount you will spend on a purchase
in dollars, in other words, its price.

When making the purchase, first the purchaseAmount is rounded to the nearest multiple of 10.
Let us call this value roundedAmount. Then, roundedAmount dollars are removed from your bank
account.

Return an integer denoting your final bank account balance after this purchase.

Notes:

- 0 is considered to be a multiple of 10 in this problem.
- When rounding, 5 is rounded upward (5 is rounded to 10, 15 is rounded to 20, 25 to 30, and
  so on).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2806
bun fullcheck 2806
```

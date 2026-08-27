# 2144. Minimum Cost of Buying Candies With Discount

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A shop is selling candies at a discount. For every two candies sold, the shop gives a
third candy for free.

The customer can choose any candy to take away for free as long as the cost of the
chosen candy is less than or equal to the minimum cost of the two candies bought.

- For example, if there are 4 candies with costs 1, 2, 3, and 4, and the customer buys
  candies with costs 2 and 3, they can take the candy with cost 1 for free, but not the
  candy with cost 4.

Given a 0-indexed integer array cost, where cost[i] denotes the cost of the ith candy,
return the minimum cost of buying all the candies.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2144
bun fullcheck 2144
```

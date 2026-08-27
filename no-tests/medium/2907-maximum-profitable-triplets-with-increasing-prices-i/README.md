# 2907. Maximum Profitable Triplets With Increasing Prices I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the 0-indexed arrays prices and profits of length n. There are n items in an store
where the ith item has a price of prices[i] and a profit of profits[i].

We have to pick three items with the following condition:

- prices[i] < prices[j] < prices[k] where i < j < k.

If we pick items with indices i, j and k satisfying the above condition, the profit
would be profits[i] + profits[j] + profits[k].

Return the maximum profit we can get, and -1 if it's not possible to pick three items
with the given condition.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2907
bun fullcheck 2907
```

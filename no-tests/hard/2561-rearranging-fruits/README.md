# 2561. Rearranging Fruits

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/rearranging-fruits/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have two fruit baskets containing n fruits each. You are given two 0-indexed integer
arrays basket1 and basket2 representing the cost of fruit in each basket. You want to
make both baskets equal. To do so, you can use the following operation as many times as you want:

- Chose two indices i and j, and swap the ith fruit of basket1 with the jth fruit of basket2.
- The cost of the swap is min(basket1[i],basket2[j]).

Two baskets are considered equal if sorting them according to the fruit cost makes them
exactly the same baskets.

Return the minimum cost to make both the baskets equal or -1 if impossible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2561
bun fullcheck 2561
```

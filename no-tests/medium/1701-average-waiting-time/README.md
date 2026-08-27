# 1701. Average Waiting Time

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/average-waiting-time/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a restaurant with a single chef. You are given an array customers, where
customers[i] = [arrivali, timei]:

- arrivali is the arrival time of the ith customer. The arrival times are sorted in
  non-decreasing order.
- timei is the time needed to prepare the order of the ith customer.

When a customer arrives, he gives the chef his order, and the chef starts preparing it once
he is idle. The customer waits till the chef finishes preparing his order. The chef does not
prepare food for more than one customer at a time. The chef prepares food for customers in
the order they were given in the input.

Return the average waiting time of all customers. Solutions within 10-5 from the actual
answer are considered accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1701
bun fullcheck 1701
```

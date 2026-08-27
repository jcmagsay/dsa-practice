# 2079. Watering Plants

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/watering-plants/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You want to water n plants in your garden with a watering can. The plants are arranged in
a row and are labeled from 0 to n - 1 from left to right where the ith plant is located at
x = i. There is a river at x = -1 that you can refill your watering can at.

Each plant needs a specific amount of water. You will water the plants in the following way:

- Water the plants in order from left to right.
- After watering the current plant, if you do not have enough water to completely water the
  next plant, return to the river to fully refill the watering can.
- You cannot refill the watering can early.

You are initially at the river (i.e., x = -1). It takes one step to move one unit on the x-axis.

Given a 0-indexed integer array plants of n integers, where plants[i] is the amount of water
the ith plant needs, and an integer capacity representing the watering can capacity, return
the number of steps needed to water all the plants.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2079
bun fullcheck 2079
```

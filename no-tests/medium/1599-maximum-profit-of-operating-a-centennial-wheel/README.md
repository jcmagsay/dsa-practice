# 1599. Maximum Profit of Operating a Centennial Wheel

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are the operator of a Centennial Wheel that has four gondolas, and each gondola has room for
up to four people. You have the ability to rotate the gondolas counterclockwise, which costs you
runningCost dollars.

You are given an array customers of length n where customers[i] is the number of new customers
arriving just before the ith rotation (0-indexed). This means you must rotate the wheel i times
before the customers[i] customers arrive. You cannot make customers wait if there is room in the
gondola. Each customer pays boardingCost dollars when they board on the gondola closest to the
ground and will exit once that gondola reaches the ground again.

You can stop the wheel at any time, including before serving all customers. If you decide to stop
serving customers, all subsequent rotations are free in order to get all the customers down
safely. Note that if there are currently more than four customers waiting at the wheel, only
four will board the gondola, and the rest will wait for the next rotation.

Return the minimum number of rotations you need to perform to maximize your profit. If there is
no scenario where the profit is positive, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1599
bun fullcheck 1599
```

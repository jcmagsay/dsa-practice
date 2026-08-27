# 683. K Empty Slots

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/k-empty-slots/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n bulbs in a row numbered from 1 to n. Initially, all the bulbs are turned off.
We turn on exactly one bulb every day until all bulbs are on after n days.

You are given an array bulbs of length n where bulbs[i] = x means that on the (i+1)th day,
we will turn on the bulb at position x where i is 0-indexed and x is 1-indexed.

Given an integer k, return the minimum day number such that there exists two turned on
bulbs that have exactly k bulbs between them that are all turned off. If there isn't
such day, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 683
bun fullcheck 683
```

# 815. Bus Routes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/bus-routes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array routes representing bus routes where routes[i] is a bus route that
the ith bus repeats forever.

For example, if routes[0] = [1, 5, 7], this means that the 0th bus travels in the sequence
1 -> 5 -> 7 -> 1 -> 5 -> 7 -> 1 -> ... forever.

You will start at the bus stop source (You are not on any bus initially), and you want to
go to the bus stop target. You can travel between bus stops by buses only.

Return the least number of buses you must take to travel from source to target.

Return -1 if it is not possible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 815
bun fullcheck 815
```

# 853. Car Fleet

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/car-fleet/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cars at given miles away from the starting mile 0, traveling to reach the mile
target.

You are given two integer array position and speed, both of length n, where position[i]
is the starting mile of the ith car and speed[i] is the speed of the ith car in miles per hour.

A car cannot pass another car, but it can catch up and then travel next to it at the speed of
the slower car.

A car fleet is a car or cars driving next to each other. The speed of the car fleet is the
minimum speed of any car in the fleet.

If a car catches up to a car fleet at the mile target, it will still be considered as part
of the car fleet.

Return the number of car fleets that will arrive at the destination.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 853
bun fullcheck 853
```

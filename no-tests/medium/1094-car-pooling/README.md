# 1094. Car Pooling

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/car-pooling/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a car with capacity empty seats. The vehicle only drives east (i.e., it cannot turn
around and drive west).

You are given the integer capacity and an array trips where
trips[i] = [numPassengersi, fromi, toi] indicates that the ith trip has numPassengersi
passengers and the locations to pick them up and drop them off are fromi and toi respectively.
The locations are given as the number of kilometers due east from the car's initial location.

Return true if it is possible to pick up and drop off all passengers for all the given trips,
or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1094
bun fullcheck 1094
```

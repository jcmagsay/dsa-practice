# 2739. Total Distance Traveled

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/total-distance-traveled/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A truck has two fuel tanks. You are given two integers, mainTank representing the fuel present
in the main tank in liters and additionalTank representing the fuel present in the additional
tank in liters.

The truck has a mileage of 10 km per liter. Whenever 5 liters of fuel get used up in the main
tank, if the additional tank has at least 1 liters of fuel, 1 liters of fuel will be transferred
from the additional tank to the main tank.

Return the maximum distance which can be traveled.

Note: Injection from the additional tank is not continuous. It happens suddenly and immediately
for every 5 liters consumed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2739
bun fullcheck 2739
```

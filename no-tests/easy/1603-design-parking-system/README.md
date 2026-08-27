# 1603. Design Parking System

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/design-parking-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a parking system for a parking lot. The parking lot has three kinds of parking
spaces: big, medium, and small, with a fixed number of slots for each size.

Implement the ParkingSystem class:

- ParkingSystem(int big, int medium, int small) Initializes object of the ParkingSystem class.
  The number of slots for each parking space are given as part of the constructor.
- bool addCar(int carType) Checks whether there is a parking space of carType for the car that
  wants to get into the parking lot. carType can be of three kinds: big, medium, or small, which
  are represented by 1, 2, and 3 respectively. A car can only park in a parking space of its
  carType. If there is no space available, return false, else park the car in that size space
  and return true.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1603
bun fullcheck 1603
```

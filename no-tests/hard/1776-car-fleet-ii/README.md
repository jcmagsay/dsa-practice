# 1776. Car Fleet II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/car-fleet-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cars traveling at different speeds in the same direction along a one-lane road.
You are given an array cars of length n, where cars[i] = [positioni, speedi] represents:

- positioni is the distance between the ith car and the beginning of the road in meters.
  It is guaranteed that positioni < positioni+1.
- speedi is the initial speed of the ith car in meters per second.

For simplicity, cars can be considered as points moving along the number line. Two cars
collide when they occupy the same position. Once a car collides with another car, they
unite and form a single car fleet. The cars in the formed fleet will have the same position
and the same speed, which is the initial speed of the slowest car in the fleet.

Return an array answer, where answer[i] is the time, in seconds, at which the ith car
collides with the next car, or -1 if the car does not collide with the next car. Answers
within 10-5 of the actual answers are accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1776
bun fullcheck 1776
```

# 2211. Count Collisions on a Road

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-collisions-on-a-road/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cars on an infinitely long road. The cars are numbered from 0 to n - 1 from left
to right and each car is present at a unique point.

You are given a 0-indexed string directions of length n. directions[i] can be either 'L', 'R',
or 'S' denoting whether the ith car is moving towards the left, towards the right, or staying
at its current point respectively. Each moving car has the same speed.

The number of collisions can be calculated as follows:

- When two cars moving in opposite directions collide with each other, the number of collisions
  increases by 2.
- When a moving car collides with a stationary car, the number of collisions increases by 1.

After a collision, the cars involved can no longer move and will stay at the point where they
collided. Other than that, cars cannot change their state or direction of motion.

Return the total number of collisions that will happen on the road.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2211
bun fullcheck 2211
```

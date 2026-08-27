# 3178. Find the Child Who Has the Ball After K Seconds

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two positive integers n and k. There are n children numbered from 0 to n - 1
standing in a queue in order from left to right.

Initially, child 0 holds a ball and the direction of passing the ball is towards the right
direction. After each second, the child holding the ball passes it to the child next to
them. Once the ball reaches either end of the line, i.e. child 0 or child n - 1, the direction
of passing is reversed.

Return the number of the child who receives the ball after k seconds.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3178
bun fullcheck 3178
```

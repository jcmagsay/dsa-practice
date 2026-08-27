# 818. Race Car

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/race-car/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Your car starts at position 0 and speed +1 on an infinite number line. Your car can go into
negative positions. Your car drives automatically according to a sequence of instructions
'A' (accelerate) and 'R' (reverse):

- When you get an instruction 'A', your car does the following:
  - position += speed
  - speed *= 2
- When you get an instruction 'R', your car does the following:
  - If your speed is positive then speed = -1
  - otherwise speed = 1

Your position stays the same.

For example, after commands "AAR", your car goes to positions 0 --> 1 --> 3 --> 3, and your
speed goes to 1 --> 2 --> 4 --> -1.

Given a target position target, return the length of the shortest sequence of instructions
to get there.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 818
bun fullcheck 818
```

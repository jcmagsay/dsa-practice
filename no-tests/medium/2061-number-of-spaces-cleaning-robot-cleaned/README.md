# 2061. Number of Spaces Cleaning Robot Cleaned

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A room is represented by a 0-indexed 2D binary matrix room where a 0 represents an empty
space and a 1 represents a space with an object. The top left corner of the room will be
empty in all test cases.

A cleaning robot starts at the top left corner of the room and is facing right. The robot
will continue heading straight until it reaches the edge of the room or it hits an object,
after which it will turn 90 degrees clockwise and repeat this process. The starting space
and all spaces that the robot visits are cleaned by it.

Return the number of clean spaces in the room if the robot runs indefinitely.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2061
bun fullcheck 2061
```

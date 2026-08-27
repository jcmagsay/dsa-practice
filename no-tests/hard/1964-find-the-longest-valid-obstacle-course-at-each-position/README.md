# 1964. Find the Longest Valid Obstacle Course at Each Position

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You want to build some obstacle courses. You are given a 0-indexed integer array obstacles of
length n, where obstacles[i] describes the height of the ith obstacle.

For every index i between 0 and n - 1 (inclusive), find the length of the longest obstacle
course in obstacles such that:

- You choose any number of obstacles between 0 and i inclusive.
- You must include the ith obstacle in the course.
- You must put the chosen obstacles in the same order as they appear in obstacles.
- Every obstacle (except the first) is taller than or the same height as the obstacle immediately
  before it.

Return an array ans of length n, where ans[i] is the length of the longest obstacle course for
index i as described above.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1964
bun fullcheck 1964
```

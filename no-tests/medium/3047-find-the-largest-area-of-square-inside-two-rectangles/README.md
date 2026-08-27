# 3047. Find the Largest Area of Square Inside Two Rectangles

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There exist n rectangles in a 2D plane with edges parallel to the x and y axis. You
are given two 2D integer arrays bottomLeft and topRight where bottomLeft[i] = [a_i, b_i]
and topRight[i] = [c_i, d_i] represent the bottom-left and top-right coordinates of the
ith rectangle, respectively.

You need to find the maximum area of a square that can fit inside the intersecting
region of at least two rectangles. Return 0 if such a square does not exist.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3047
bun fullcheck 3047
```

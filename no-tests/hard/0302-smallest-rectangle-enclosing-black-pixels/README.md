# 302. Smallest Rectangle Enclosing Black Pixels

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n binary matrix image where 0 represents a white pixel and 1 represents
a black pixel.

The black pixels are connected (i.e., there is only one black region). Pixels are connected
horizontally and vertically.

Given two integers x and y that represents the location of one of the black pixels, return
the area of the smallest (axis-aligned) rectangle that encloses all black pixels.

You must write an algorithm with less than O(mn) runtime complexity

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 302
bun fullcheck 302
```

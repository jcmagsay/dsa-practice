# 850. Rectangle Area II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/rectangle-area-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D array of axis-aligned rectangles. Each rectangle[i] = [xi1, yi1, xi2, yi2]
denotes the ith rectangle where (xi1, yi1) are the coordinates of the bottom-left corner, and
(xi2, yi2) are the coordinates of the top-right corner.

Calculate the total area covered by all rectangles in the plane. Any area covered by two or more
rectangles should only be counted once.

Return the total area. Since the answer may be too large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 850
bun fullcheck 850
```

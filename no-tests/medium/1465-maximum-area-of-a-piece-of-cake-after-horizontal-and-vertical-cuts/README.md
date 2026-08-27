# 1465. Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a rectangular cake of size h x w and two arrays of integers horizontalCuts and
verticalCuts where:

- horizontalCuts[i] is the distance from the top of the rectangular cake to the ith horizontal
  cut and similarly, and
- verticalCuts[j] is the distance from the left of the rectangular cake to the jth vertical cut.

Return the maximum area of a piece of cake after you cut at each horizontal and vertical position
provided in the arrays horizontalCuts and verticalCuts. Since the answer can be a large number,
return this modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1465
bun fullcheck 1465
```

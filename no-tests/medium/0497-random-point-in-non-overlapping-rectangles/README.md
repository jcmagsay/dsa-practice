# 497. Random Point in Non-overlapping Rectangles

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of non-overlapping axis-aligned rectangles rects where
rects[i] = [ai, bi, xi, yi] indicates that (ai, bi) is the bottom-left corner point of the
ith rectangle and (xi, yi) is the top-right corner point of the ith rectangle. Design an
algorithm to pick a random integer point inside the space covered by one of the given
rectangles. A point on the perimeter of a rectangle is included in the space covered by
the rectangle.

Any integer point inside the space covered by one of the given rectangles should be equally
likely to be returned.

Note that an integer point is a point that has integer coordinates.

Implement the Solution class:

- Solution(int[][] rects) Initializes the object with the given rectangles rects.
- int[] pick() Returns a random integer point [u, v] inside the space covered by one of the
  given rectangles.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 497
bun fullcheck 497
```

# 1320. Minimum Distance to Type a Word Using Two Fingers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a keyboard layout as shown above in the X-Y plane, where each English uppercase letter
is located at some coordinate.

For example, the letter 'A' is located at coordinate (0, 0), the letter 'B' is located at
coordinate (0, 1), the letter 'P' is located at coordinate (2, 3) and the letter 'Z' is located
at coordinate (4, 1).

Given the string word, return the minimum total distance to type such string using only two
fingers.

The distance between coordinates (x1, y1) and (x2, y2) is |x1 - x2| + |y1 - y2|.

Note that the initial positions of your two fingers are considered free so do not count towards
your total distance, also your two fingers do not have to start at the first letter or the first
two letters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1320
bun fullcheck 1320
```

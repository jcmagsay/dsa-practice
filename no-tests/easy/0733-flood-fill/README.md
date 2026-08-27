# 733. Flood Fill

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/flood-fill/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An image is represented by an m x n integer grid image where image[i][j] represents
the pixel value of the image.

You are also given three integers sr, sc, and newColor. You should perform a flood
fill on the image starting from the pixel image[sr][sc].

To perform a flood fill, consider the starting pixel, plus any pixels connected
4-directionally to the starting pixel of the same color as the starting pixel,
plus any pixels connected 4-directionally to those pixels (also with the same color),
and so on. Replace the color of all of the aforementioned pixels with newColor.

Return the modified image after performing the flood fill.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 733
bun fullcheck 733
```

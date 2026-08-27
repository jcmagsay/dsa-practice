# 661. Image Smoother

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/image-smoother/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An image smoother is a filter of the size 3 x 3 that can be applied to each cell of an image by
rounding down the average of the cell and the eight surrounding cells (i.e., the average of the
nine cells in the blue smoother). If one or more of the surrounding cells of a cell is not
present, we do not consider it in the average (i.e., the average of the four cells in the red
smoother).

Given an m x n integer matrix img representing the grayscale of an image, return the image after
applying the smoother on each cell of it.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 661
bun fullcheck 661
```

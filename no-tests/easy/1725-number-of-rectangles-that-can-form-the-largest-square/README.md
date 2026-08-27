# 1725. Number Of Rectangles That Can Form The Largest Square

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array rectangles where rectangles[i] = [li, wi] represents the ith rectangle
of length li and width wi.

You can cut the ith rectangle to form a square with a side length of k if both k <= li and
k <= wi. For example, if you have a rectangle [4,6], you can cut it to get a square with a
side length of at most 4.

Let maxLen be the side length of the largest square you can obtain from any of the given
rectangles.

Return the number of rectangles that can make a square with a side length of maxLen.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1725
bun fullcheck 1725
```

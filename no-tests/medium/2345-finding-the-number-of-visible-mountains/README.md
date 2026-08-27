# 2345. Finding the Number of Visible Mountains

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/finding-the-number-of-visible-mountains/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D integer array peaks where peaks[i] = [xi, yi] states that mountain
i has a peak at coordinates (xi, yi). A mountain can be described as a right-angled isosceles
triangle, with its base along the x-axis and a right angle at its peak. More formally, the
gradients of ascending and descending the mountain are 1 and -1 respectively.

A mountain is considered visible if its peak does not lie within another mountain (including
the border of other mountains).

Return the number of visible mountains.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2345
bun fullcheck 2345
```

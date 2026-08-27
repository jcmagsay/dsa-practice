# 2101. Detonate the Maximum Bombs

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/detonate-the-maximum-bombs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of bombs. The range of a bomb is defined as the area where its effect
can be felt. This area is in the shape of a circle with the center as the location of the bomb.

The bombs are represented by a 0-indexed 2D integer array bombs where bombs[i] = [xi, yi, ri].
xi and yi denote the X-coordinate and Y-coordinate of the location of the ith bomb, whereas ri
denotes the radius of its range.

You may choose to detonate a single bomb. When a bomb is detonated, it will detonate all bombs
that lie in its range. These bombs will further detonate the bombs that lie in their ranges.

Given the list of bombs, return the maximum number of bombs that can be detonated if you are
allowed to detonate only one bomb.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2101
bun fullcheck 2101
```

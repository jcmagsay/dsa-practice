# 2158. Amount of New Area Painted Each Day

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/amount-of-new-area-painted-each-day/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a long and thin painting that can be represented by a number line. You are given
a 0-indexed 2D integer array paint of length n, where paint[i] = [starti, endi]. This means
that on the ith day you need to paint the area between starti and endi.

Painting the same area multiple times will create an uneven painting so you only want to
paint each area of the painting at most once.

Return an integer array worklog of length n, where worklog[i] is the amount of new area that
you painted on the ith day.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2158
bun fullcheck 2158
```

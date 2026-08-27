# 3323. Minimize Connected Groups by Inserting Interval

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D array intervals, where intervals[i] = [starti, endi] represents the
start and the end of interval i. You are also given an integer k.

You must add exactly one new interval [startnew, endnew] to the array such that:

- The length of the new interval, endnew - startnew, is at most k.
- After adding, the number of connected groups in intervals is minimized.

A connected group of intervals is a maximal collection of intervals that, when considered
together, cover a continuous range from the smallest point to the largest point with no gaps
between them. Here are some examples:

- A group of intervals [[1, 2], [2, 5], [3, 3]] is connected because together they cover the
    range from 1 to 5 without any gaps.
- However, a group of intervals [[1, 2], [3, 4]] is not connected because the segment (2, 3)
    is not covered.

Return the minimum number of connected groups after adding exactly one new interval to the array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3323
bun fullcheck 3323
```

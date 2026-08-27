# 57. Insert Interval

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/insert-interval/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of non-overlapping intervals intervals where
intervals[i] = [starti, endi] represent the start and the end of the
ith interval and intervals is sorted in ascending order by starti.
You are also given an interval newInterval = [start, end] that
represents the start and end of another interval.

Insert newInterval into intervals such that intervals is still sorted
in ascending order by starti and intervals still does not have any
overlapping intervals (merge overlapping intervals if necessary).

Return intervals after the insertion.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 57
bun fullcheck 57
```

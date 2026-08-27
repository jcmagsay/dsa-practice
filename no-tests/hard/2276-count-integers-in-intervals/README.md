# 2276. Count Integers in Intervals

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-integers-in-intervals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an empty set of intervals, implement a data structure that can:

- Add an interval to the set of intervals.
- Count the number of integers that are present in at least one interval.

Implement the CountIntervals class:

- CountIntervals() Initializes the object with an empty set of intervals.
- void add(int left, int right) Adds the interval [left, right] to the set of intervals.
- int count() Returns the number of integers that are present in at least one interval.

Note that an interval [left, right] denotes all the integers x where left <= x <= right.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2276
bun fullcheck 2276
```

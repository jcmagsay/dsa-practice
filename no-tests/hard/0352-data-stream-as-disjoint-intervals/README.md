# 352. Data Stream as Disjoint Intervals

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/data-stream-as-disjoint-intervals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a data stream input of non-negative integers a1, a2, ..., an, summarize the
numbers seen so far as a list of disjoint intervals.

Implement the SummaryRanges class:

- SummaryRanges() Initializes the object with an empty stream.
- void addNum(int value) Adds the integer value to the stream.
- int[][] getIntervals() Returns a summary of the integers in the stream currently as
  a list of disjoint intervals [starti, endi]. The answer should be sorted by starti.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 352
bun fullcheck 352
```

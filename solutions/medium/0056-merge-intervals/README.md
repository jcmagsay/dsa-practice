# 56. Merge Intervals

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/merge-intervals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of intervals where intervals[i] = [starti, endi], merge all
overlapping intervals, and return an array of the non-overlapping intervals
that cover all the intervals in the input.

## Input constraints

- `1 <= intervals.length <= 10^4`
- `0 <= start <= end <= 10^4`

## Examples

### Obvious cases

**overlap**

- Input arguments: `[[[1,3],[2,6],[8,10],[15,18]]]`
- Expected: `[[1,6],[8,10],[15,18]]`

**Why this is correct:** After sorting by start, merge the next interval whenever `next.start <= current.end`; otherwise begin a new interval. Applying that rule to `[[1,3],[2,6],[8,10],[15,18]]` produces `[[1,6],[8,10],[15,18]]`.

### Edge and outlier cases

**touching endpoints**

- Input arguments: `[[[1,4],[4,5]]]`
- Expected: `[[1,5]]`

**Why this is correct:** After sorting by start, merge the next interval whenever `next.start <= current.end`; otherwise begin a new interval. Applying that rule to `[[1,4],[4,5]]` produces `[[1,5]]`.

**contained interval**

- Input arguments: `[[[1,10],[2,3]]]`
- Expected: `[[1,10]]`

**Why this is correct:** After sorting by start, merge the next interval whenever `next.start <= current.end`; otherwise begin a new interval. Applying that rule to `[[1,10],[2,3]]` produces `[[1,10]]`.

**unsorted input**

- Input arguments: `[[[8,10],[1,4],[2,3]]]`
- Expected: `[[1,4],[8,10]]`

**Why this is correct:** After sorting by start, merge the next interval whenever `next.start <= current.end`; otherwise begin a new interval. Applying that rule to `[[8,10],[1,4],[2,3]]` produces `[[1,4],[8,10]]`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 56
bun fullcheck 56
```

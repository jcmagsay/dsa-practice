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

## Examples and test coverage

### Lite · core behavior

- **overlap**
  - Input: `[[[1,3],[2,6],[8,10],[15,18]]]`
  - Expected: `[[1,6],[8,10],[15,18]]`
- **leaves disjoint intervals unchanged**
  - Input: `[[[1,2],[4,5],[7,8]]]`
  - Expected: `[[1,2],[4,5],[7,8]]`
- **merges a transitive overlap chain**
  - Input: `[[[1,3],[2,5],[4,8]]]`
  - Expected: `[[1,8]]`
- **merges intervals with the same start**
  - Input: `[[[2,4],[2,8],[2,3]]]`
  - Expected: `[[2,8]]`
- **produces multiple merged groups**
  - Input: `[[[1,5],[2,3],[7,9],[8,12]]]`
  - Expected: `[[1,5],[7,12]]`

### Hard · edge and outlier behavior

- **touching endpoints**
  - Input: `[[[1,4],[4,5]]]`
  - Expected: `[[1,5]]`
- **contained interval**
  - Input: `[[[1,10],[2,3]]]`
  - Expected: `[[1,10]]`
- **unsorted input**
  - Input: `[[[8,10],[1,4],[2,3]]]`
  - Expected: `[[1,4],[8,10]]`
- **single interval**
  - Input: `[[[3,7]]]`
  - Expected: `[[3,7]]`
- **zero-length interval touches another**
  - Input: `[[[1,1],[1,2]]]`
  - Expected: `[[1,2]]`

### Performance · O(n log n)

- sorts and merges maximum interval count (n = 10,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 56
bun hard 56
bun perf 56
bun full 56
```

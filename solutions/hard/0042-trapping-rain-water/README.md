# 42. Trapping Rain Water

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/trapping-rain-water/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given n non-negative integers representing an elevation map where the
width of each bar is 1, compute how much water it can trap after raining.

## Input constraints

- `1 <= height.length <= 2 * 10^4`
- `0 <= height[i] <= 10^5`

## Examples and test coverage

### Lite · core behavior

- **classic basin**
  - Input: `[[0,1,0,2,1,0,1,3,2,1,2,1]]`
  - Expected: `6`
- **deep uneven basin**
  - Input: `[[3,0,2,0,4]]`
  - Expected: `7`
- **single valley**
  - Input: `[[2,0,2]]`
  - Expected: `2`
- **descending walls retain a pocket**
  - Input: `[[5,4,1,2]]`
  - Expected: `1`
- **two unit basins**
  - Input: `[[1,0,1,0,1]]`
  - Expected: `2`

### Hard · edge and outlier behavior

- **empty**
  - Input: `[[]]`
  - Expected: `0`
- **monotonic**
  - Input: `[[1,2,3,4]]`
  - Expected: `0`
- **wide basin**
  - Input: `[[4,2,0,3,2,5]]`
  - Expected: `9`
- **flat**
  - Input: `[[2,2,2]]`
  - Expected: `0`
- **single bar**
  - Input: `[[5]]`
  - Expected: `0`

### Performance · O(n)

- fills a maximum-length wide basin (n = 20,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 42
bun hard 42
bun perf 42
bun full 42
```

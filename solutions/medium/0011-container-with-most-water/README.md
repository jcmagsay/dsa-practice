# 11. Container With Most Water

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/container-with-most-water/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given n non-negative integers `a1, a2, ..., an ,` where each represents a point at
coordinate `(i, ai)`. `n` vertical lines are drawn such that the two endpoints of
the line `i` is at `(i, ai)` and `(i, 0)`. Find two lines, which, together with the
x-axis forms a container, such that the container contains the most water.

Notice that you may not slant the container.

## Input constraints

- `2 <= height.length <= 10^5`
- `0 <= height[i] <= 10^4`

## Examples and test coverage

### Lite · core behavior

- **classic**
  - Input: `[[1,8,6,2,5,4,8,3,7]]`
  - Expected: `49`
- **three lines**
  - Input: `[[1,2,1]]`
  - Expected: `2`
- **equal heights**
  - Input: `[[2,2,2,2]]`
  - Expected: `6`
- **matching outer walls**
  - Input: `[[5,1,5]]`
  - Expected: `10`
- **wide tall pair beats closer walls**
  - Input: `[[3,9,3,4,7,2,12,6]]`
  - Expected: `45`

### Hard · edge and outlier behavior

- **two lines**
  - Input: `[[1,1]]`
  - Expected: `1`
- **outer lines win**
  - Input: `[[4,3,2,1,4]]`
  - Expected: `16`
- **narrow tall lines**
  - Input: `[[1,2,4,3]]`
  - Expected: `4`
- **all zero heights**
  - Input: `[[0,0,0]]`
  - Expected: `0`
- **maximum heights separated by zero**
  - Input: `[[10000,0,10000]]`
  - Expected: `20000`

### Performance · O(n)

- handles maximum-length equal walls (n = 100,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 11
bun hard 11
bun perf 11
bun full 11
```

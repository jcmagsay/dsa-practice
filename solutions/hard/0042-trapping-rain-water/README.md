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

## Examples

### Obvious cases

**classic basin**

- Input arguments: `[[0,1,0,2,1,0,1,3,2,1,2,1]]`
- Expected: `6`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,0,1,0,1,2,1,0,0,1,0,0]`. Summing those contributions gives `0 + 0 + 1 + 0 + 1 + 2 + 1 + 0 + 0 + 1 + 0 + 0 = 6`.

**deep uneven basin**

- Input arguments: `[[3,0,2,0,4]]`
- Expected: `7`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,3,1,3,0]`. Summing those contributions gives `0 + 3 + 1 + 3 + 0 = 7`.

**single valley**

- Input arguments: `[[2,0,2]]`
- Expected: `2`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,2,0]`. Summing those contributions gives `0 + 2 + 0 = 2`.

**descending walls retain a pocket**

- Input arguments: `[[5,4,1,2]]`
- Expected: `1`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,0,1,0]`. Summing those contributions gives `0 + 0 + 1 + 0 = 1`.

**two unit basins**

- Input arguments: `[[1,0,1,0,1]]`
- Expected: `2`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,1,0,1,0]`. Summing those contributions gives `0 + 1 + 0 + 1 + 0 = 2`.

### Edge and outlier cases

**empty**

- Input arguments: `[[]]`
- Expected: `0`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[]`. Summing those contributions gives ` = 0`.

**monotonic**

- Input arguments: `[[1,2,3,4]]`
- Expected: `0`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,0,0,0]`. Summing those contributions gives `0 + 0 + 0 + 0 = 0`.

**wide basin**

- Input arguments: `[[4,2,0,3,2,5]]`
- Expected: `9`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,2,4,1,2,0]`. Summing those contributions gives `0 + 2 + 4 + 1 + 2 + 0 = 9`.

**flat**

- Input arguments: `[[2,2,2]]`
- Expected: `0`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0,0,0]`. Summing those contributions gives `0 + 0 + 0 = 0`.

**single bar**

- Input arguments: `[[5]]`
- Expected: `0`

**Why this is correct:** At each index, trapped water is `max(0, min(maxLeft, maxRight) - height)`, giving `[0]`. Summing those contributions gives `0 = 0`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 42
bun fullcheck 42
bun perfcheck 42
```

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

## Examples

### Obvious cases

**classic**

- Input arguments: `[[1,8,6,2,5,4,8,3,7]]`
- Expected: `49`

**Why this is correct:** The best walls are at indices `1` and `8`. Their width is `8 - 1 = 7` and limiting height is `min(8, 7) = 7`, so area `= width * height = 49`.

**three lines**

- Input arguments: `[[1,2,1]]`
- Expected: `2`

**Why this is correct:** The best walls are at indices `0` and `2`. Their width is `2 - 0 = 2` and limiting height is `min(1, 1) = 1`, so area `= width * height = 2`.

**equal heights**

- Input arguments: `[[2,2,2,2]]`
- Expected: `6`

**Why this is correct:** The best walls are at indices `0` and `3`. Their width is `3 - 0 = 3` and limiting height is `min(2, 2) = 2`, so area `= width * height = 6`.

**matching outer walls**

- Input arguments: `[[5,1,5]]`
- Expected: `10`

**Why this is correct:** The best walls are at indices `0` and `2`. Their width is `2 - 0 = 2` and limiting height is `min(5, 5) = 5`, so area `= width * height = 10`.

**wide tall pair beats closer walls**

- Input arguments: `[[3,9,3,4,7,2,12,6]]`
- Expected: `45`

**Why this is correct:** The best walls are at indices `1` and `6`. Their width is `6 - 1 = 5` and limiting height is `min(9, 12) = 9`, so area `= width * height = 45`.

### Edge and outlier cases

**two lines**

- Input arguments: `[[1,1]]`
- Expected: `1`

**Why this is correct:** The best walls are at indices `0` and `1`. Their width is `1 - 0 = 1` and limiting height is `min(1, 1) = 1`, so area `= width * height = 1`.

**outer lines win**

- Input arguments: `[[4,3,2,1,4]]`
- Expected: `16`

**Why this is correct:** The best walls are at indices `0` and `4`. Their width is `4 - 0 = 4` and limiting height is `min(4, 4) = 4`, so area `= width * height = 16`.

**narrow tall lines**

- Input arguments: `[[1,2,4,3]]`
- Expected: `4`

**Why this is correct:** The best walls are at indices `1` and `3`. Their width is `3 - 1 = 2` and limiting height is `min(2, 3) = 2`, so area `= width * height = 4`.

**all zero heights**

- Input arguments: `[[0,0,0]]`
- Expected: `0`

**Why this is correct:** The best walls are at indices `0` and `1`. Their width is `1 - 0 = 1` and limiting height is `min(0, 0) = 0`, so area `= width * height = 0`.

**maximum heights separated by zero**

- Input arguments: `[[10000,0,10000]]`
- Expected: `20000`

**Why this is correct:** The best walls are at indices `0` and `2`. Their width is `2 - 0 = 2` and limiting height is `min(10000, 10000) = 10000`, so area `= width * height = 20000`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 11
bun fullcheck 11
bun perfcheck 11
```

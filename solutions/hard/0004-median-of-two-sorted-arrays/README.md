# 4. Median of Two Sorted Arrays

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are two sorted arrays nums1 and nums2 of size m and n respectively.

Find the median of the two sorted arrays.
The overall run time complexity should be O(log (m+n)).

You may assume nums1 and nums2 cannot be both empty.

## Input constraints

- `0 <= nums1.length, nums2.length <= 1000`
- The combined length is at least `1`.
- Both arrays are sorted.

## Examples and test coverage

### Lite · core behavior

- **odd total**
  - Input: `[[1,3],[2]]`
  - Expected: `2`
- **even total**
  - Input: `[[1,2],[3,4]]`
  - Expected: `2.5`
- **unequal lengths with odd total**
  - Input: `[[1,2],[3,4,5]]`
  - Expected: `3`
- **separated value ranges**
  - Input: `[[1,2,3],[10,11,12]]`
  - Expected: `6.5`
- **duplicates span the median**
  - Input: `[[1,2,2],[2,3]]`
  - Expected: `2`

### Hard · edge and outlier behavior

- **first empty**
  - Input: `[[],[1]]`
  - Expected: `1`
- **partition at boundary**
  - Input: `[[0,0],[0,0]]`
  - Expected: `0`
- **negative values**
  - Input: `[[-5,-3],[-4,-2]]`
  - Expected: `-3.5`
- **second array empty**
  - Input: `[[2,3],[]]`
  - Expected: `2.5`
- **opposite large values**
  - Input: `[[-1000000],[1000000]]`
  - Expected: `0`

### Performance · O(log min(m,n))

- partition growth remains logarithmic (m = n = 1,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 4
bun hard 4
bun perf 4
bun full 4
```

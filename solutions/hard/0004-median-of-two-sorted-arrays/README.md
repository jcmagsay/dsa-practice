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

## Examples

### Obvious cases

**odd total**

- Input arguments: `[[1,3],[2]]`
- Expected: `2`

**Why this is correct:** The merged order is `[1,2,3]`. Its middle position is `floor(3/2) = 1`, containing `2`.

**even total**

- Input arguments: `[[1,2],[3,4]]`
- Expected: `2.5`

**Why this is correct:** The merged order is `[1,2,3,4]`. The two middle values are `2` and `3`, so the median is `(2 + 3) / 2 = 2.5`.

**unequal lengths with odd total**

- Input arguments: `[[1,2],[3,4,5]]`
- Expected: `3`

**Why this is correct:** The merged order is `[1,2,3,4,5]`. Its middle position is `floor(5/2) = 2`, containing `3`.

**separated value ranges**

- Input arguments: `[[1,2,3],[10,11,12]]`
- Expected: `6.5`

**Why this is correct:** The merged order is `[1,2,3,10,11,12]`. The two middle values are `3` and `10`, so the median is `(3 + 10) / 2 = 6.5`.

**duplicates span the median**

- Input arguments: `[[1,2,2],[2,3]]`
- Expected: `2`

**Why this is correct:** The merged order is `[1,2,2,2,3]`. Its middle position is `floor(5/2) = 2`, containing `2`.

### Edge and outlier cases

**first empty**

- Input arguments: `[[],[1]]`
- Expected: `1`

**Why this is correct:** The merged order is `[1]`. Its middle position is `floor(1/2) = 0`, containing `1`.

**partition at boundary**

- Input arguments: `[[0,0],[0,0]]`
- Expected: `0`

**Why this is correct:** The merged order is `[0,0,0,0]`. The two middle values are `0` and `0`, so the median is `(0 + 0) / 2 = 0`.

**negative values**

- Input arguments: `[[-5,-3],[-4,-2]]`
- Expected: `-3.5`

**Why this is correct:** The merged order is `[-5,-4,-3,-2]`. The two middle values are `-4` and `-3`, so the median is `(-4 + -3) / 2 = -3.5`.

**second array empty**

- Input arguments: `[[2,3],[]]`
- Expected: `2.5`

**Why this is correct:** The merged order is `[2,3]`. The two middle values are `2` and `3`, so the median is `(2 + 3) / 2 = 2.5`.

**opposite large values**

- Input arguments: `[[-1000000],[1000000]]`
- Expected: `0`

**Why this is correct:** The merged order is `[-1000000,1000000]`. The two middle values are `-1000000` and `1000000`, so the median is `(-1000000 + 1000000) / 2 = 0`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 4
bun fullcheck 4
bun perfcheck 4
```

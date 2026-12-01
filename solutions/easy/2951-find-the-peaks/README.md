# 2951. Find the Peaks

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-peaks/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array mountain. Your task is to find all the peaks in the
mountain array.

Return an array that consists of indices of peaks in the given array in any order.

Notes:
- A peak is defined as an element that is strictly greater than its neighboring elements.
- The first and last elements of the array are not a peak.

## Input constraints

- `3 <= mountain.length <= 100`
- `1 <= mountain[i] <= 100`

## Examples and test coverage

### Lite · core behavior

- **official example: a tie at the right endpoint**
  - Input: `[[2,4,4]]`
  - Expected: `[]`
- **official example: two peaks of different heights**
  - Input: `[[1,4,3,8,5]]`
  - Expected: `[1,3]`
- **finds one peak after a long climb**
  - Input: `[[1,2,3,7,5]]`
  - Expected: `[3]`
- **finds no peaks in a strictly descending array**
  - Input: `[[9,7,5,3,1]]`
  - Expected: `[]`
- **finds two strict peaks and skips endpoints and a plateau**
  - Input: `[[9,1,4,2,5,5,1,6,2,8]]`
  - Expected: `[2,7]`

### Hard · edge and outlier behavior

- **finds the only interior peak at minimum length**
  - Input: `[[1,100,1]]`
  - Expected: `[1]`
- **rejects a candidate tied with its left neighbor**
  - Input: `[[4,4,2]]`
  - Expected: `[]`
- **finds no peaks when the entire array is flat**
  - Input: `[[100,100,100,100,100]]`
  - Expected: `[]`
- **skips equal runs and resumes checking at the next rise**
  - Input: `[[1,7,7,7,2,6,3,3,8,8,1,5,2]]`
  - Expected: `[5,11]`
- **finds every interior high in a maximum-length alternating array**
  - Input: `[[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]]`
  - Expected: `[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98]`

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 2951
bun hard 2951
```

# 704. Binary Search

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/binary-search/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers nums which is sorted in ascending order, and an
integer target, write a function to search target in nums. If target exists,
then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.

## Input constraints

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i], target <= 10^4`
- `nums` is sorted with unique values.

## Examples and test coverage

### Lite · core behavior

- **target present**
  - Input: `[[-1,0,3,5,9,12],9]`
  - Expected: `4`
- **target is first**
  - Input: `[[1,3,5,7,9],1]`
  - Expected: `0`
- **target is last**
  - Input: `[[1,3,5,7,9],9]`
  - Expected: `4`
- **finds a negative target**
  - Input: `[[-10,-4,0,6,12],-4]`
  - Expected: `1`
- **target is middle**
  - Input: `[[2,4,6,8,10],6]`
  - Expected: `2`

### Hard · edge and outlier behavior

- **target absent**
  - Input: `[[-1,0,3,5,9,12],2]`
  - Expected: `-1`
- **single match**
  - Input: `[[5],5]`
  - Expected: `0`
- **single miss**
  - Input: `[[5],-5]`
  - Expected: `-1`
- **target below two elements**
  - Input: `[[2,4],1]`
  - Expected: `-1`
- **target above two elements**
  - Input: `[[2,4],5]`
  - Expected: `-1`

### Performance · O(log n)

- search growth remains logarithmic (n = 10,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 704
bun hard 704
bun perf 704
bun full 704
```

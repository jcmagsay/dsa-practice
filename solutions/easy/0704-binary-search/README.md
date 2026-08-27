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

## Examples

### Obvious cases

**target present**

- Input arguments: `[[-1,0,3,5,9,12],9]`
- Expected: `4`

**Why this is correct:** The sorted array has `nums[4] = 9 = 9`, so index `4` is correct.

### Edge and outlier cases

**target absent**

- Input arguments: `[[-1,0,3,5,9,12],2]`
- Expected: `-1`

**Why this is correct:** The target `2` does not occur in the sorted array `[-1,0,3,5,9,12]`, so the required sentinel is `-1`.

**single match**

- Input arguments: `[[5],5]`
- Expected: `0`

**Why this is correct:** The sorted array has `nums[0] = 5 = 5`, so index `0` is correct.

**single miss**

- Input arguments: `[[5],-5]`
- Expected: `-1`

**Why this is correct:** The target `-5` does not occur in the sorted array `[5]`, so the required sentinel is `-1`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 704
bun fullcheck 704
```

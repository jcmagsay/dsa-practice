# 1. Two Sum

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/two-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers `nums` and an integer `target`, return indices
of the two numbers such that they add up to `target`.

You may assume that each input has exactly one valid pair of indices, and you
may not use the same element twice.

You can return the answer in any order.

## Input constraints

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i], target <= 10^9`
- Exactly one valid pair of indices exists; either index order is accepted.

## Examples

### Obvious cases

**finds a pair**

- Input arguments: `[[2,7,11,15],9]`
- Expected: `[0,1]`

**Why this is correct:** At indices `0` and `1`, the values are `2` and `7`. Therefore `nums[0] + nums[1] = 2 + 7 = 9`. Because `0 != 1`, two distinct entries are used.

### Edge and outlier cases

**supports negatives**

- Input arguments: `[[-3,4,3,90],0]`
- Expected: `[0,2]`

**Why this is correct:** At indices `0` and `2`, the values are `-3` and `3`. Therefore `nums[0] + nums[2] = -3 + 3 = 0`. Because `0 != 2`, two distinct entries are used.

**uses distinct duplicates**

- Input arguments: `[[3,3],6]`
- Expected: `[0,1]`

**Why this is correct:** At indices `0` and `1`, the values are `3` and `3`. Therefore `nums[0] + nums[1] = 3 + 3 = 6`. Because `0 != 1`, two distinct entries are used.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1
bun fullcheck 1
```

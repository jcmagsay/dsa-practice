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

**finds the pair at the beginning**

- Input arguments: `[[2,7,11,15],9]`
- Expected: `[0,1]`

**Why this is correct:** At indices `0` and `1`, the values are `2` and `7`. Therefore `nums[0] + nums[1] = 2 + 7 = 9`. Because `0 != 1`, two distinct entries are used.

**finds a non-adjacent pair**

- Input arguments: `[[3,2,4],7]`
- Expected: `[0,2]`

**Why this is correct:** At indices `0` and `2`, the values are `3` and `4`. Therefore `nums[0] + nums[2] = 3 + 4 = 7`. Because `0 != 2`, two distinct entries are used.

**finds the pair at the end**

- Input arguments: `[[1,4,6,10],16]`
- Expected: `[2,3]`

**Why this is correct:** At indices `2` and `3`, the values are `6` and `10`. Therefore `nums[2] + nums[3] = 6 + 10 = 16`. Because `2 != 3`, two distinct entries are used.

**ignores larger unrelated values**

- Input arguments: `[[8,2,11,7],9]`
- Expected: `[1,3]`

**Why this is correct:** At indices `1` and `3`, the values are `2` and `7`. Therefore `nums[1] + nums[3] = 2 + 7 = 9`. Because `1 != 3`, two distinct entries are used.

**uses a pair after several misses**

- Input arguments: `[[14,3,6,20],26]`
- Expected: `[2,3]`

**Why this is correct:** At indices `2` and `3`, the values are `6` and `20`. Therefore `nums[2] + nums[3] = 6 + 20 = 26`. Because `2 != 3`, two distinct entries are used.

### Edge and outlier cases

**supports negatives**

- Input arguments: `[[-3,4,3,90],0]`
- Expected: `[0,2]`

**Why this is correct:** At indices `0` and `2`, the values are `-3` and `3`. Therefore `nums[0] + nums[2] = -3 + 3 = 0`. Because `0 != 2`, two distinct entries are used.

**uses distinct duplicates**

- Input arguments: `[[3,3],6]`
- Expected: `[0,1]`

**Why this is correct:** At indices `0` and `1`, the values are `3` and `3`. Therefore `nums[0] + nums[1] = 3 + 3 = 6`. Because `0 != 1`, two distinct entries are used.

**uses two distinct zero entries**

- Input arguments: `[[0,4,3,0],0]`
- Expected: `[0,3]`

**Why this is correct:** At indices `0` and `3`, the values are `0` and `0`. Therefore `nums[0] + nums[3] = 0 + 0 = 0`. Because `0 != 3`, two distinct entries are used.

**finds two negative values**

- Input arguments: `[[-10,-3,5,8],-13]`
- Expected: `[0,1]`

**Why this is correct:** At indices `0` and `1`, the values are `-10` and `-3`. Therefore `nums[0] + nums[1] = -10 + -3 = -13`. Because `0 != 1`, two distinct entries are used.

**finds a pair at the final two indices**

- Input arguments: `[[1,2,3,4,99],103]`
- Expected: `[3,4]`

**Why this is correct:** At indices `3` and `4`, the values are `4` and `99`. Therefore `nums[3] + nums[4] = 4 + 99 = 103`. Because `3 != 4`, two distinct entries are used.

**supports opposite constraint-boundary values**

- Input arguments: `[[-1000000000,17,42,1000000000],0]`
- Expected: `[0,3]`

**Why this is correct:** At indices `0` and `3`, the values are `-1000000000` and `1000000000`. Therefore `nums[0] + nums[3] = -1000000000 + 1000000000 = 0`. Because `0 != 3`, two distinct entries are used.

**does not reuse a single matching value**

- Input arguments: `[[5,75,25,10,-5],20]`
- Expected: `[2,4]`

**Why this is correct:** At indices `2` and `4`, the values are `25` and `-5`. Therefore `nums[2] + nums[4] = 25 + -5 = 20`. Because `2 != 4`, two distinct entries are used.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1
bun fullcheck 1
bun perfcheck 1
```

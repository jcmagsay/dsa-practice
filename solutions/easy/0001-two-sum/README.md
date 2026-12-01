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

## Examples and test coverage

### Lite · core behavior

- **finds the pair at the beginning**
  - Input: `[[2,7,11,15],9]`
  - Expected: `[0,1]`
- **finds a non-adjacent pair**
  - Input: `[[3,2,4],7]`
  - Expected: `[0,2]`
- **finds the pair at the end**
  - Input: `[[1,4,6,10],16]`
  - Expected: `[2,3]`
- **ignores larger unrelated values**
  - Input: `[[8,2,11,7],9]`
  - Expected: `[1,3]`
- **uses a pair after several misses**
  - Input: `[[14,3,6,20],26]`
  - Expected: `[2,3]`

### Hard · edge and outlier behavior

- **supports negatives**
  - Input: `[[-3,4,3,90],0]`
  - Expected: `[0,2]`
- **uses distinct duplicates**
  - Input: `[[3,3],6]`
  - Expected: `[0,1]`
- **uses two distinct zero entries**
  - Input: `[[0,4,3,0],0]`
  - Expected: `[0,3]`
- **finds two negative values**
  - Input: `[[-10,-3,5,8],-13]`
  - Expected: `[0,1]`
- **finds a pair at the final two indices**
  - Input: `[[1,2,3,4,99],103]`
  - Expected: `[3,4]`
- **supports opposite constraint-boundary values**
  - Input: `[[-1000000000,17,42,1000000000],0]`
  - Expected: `[0,3]`
- **does not reuse a single matching value**
  - Input: `[[5,75,25,10,-5],20]`
  - Expected: `[2,4]`

### Performance · O(n)

- finds a pair at the maximum input length (n = 10,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 1
bun hard 1
bun perf 1
bun full 1
```

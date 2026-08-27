# 2025. Maximum Number of Ways to Partition an Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n. The number of ways to partition
nums is the number of pivot indices that satisfy both conditions:

- 1 <= pivot < n
- nums[0] + nums[1] + ... + nums[pivot - 1] == nums[pivot] + nums[pivot + 1] + ... + nums[n - 1]

You are also given an integer k. You can choose to change the value of one element of nums to
k, or to leave the array unchanged.

Return the maximum possible number of ways to partition nums to satisfy both conditions after
changing at most one element.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2025
bun fullcheck 2025
```

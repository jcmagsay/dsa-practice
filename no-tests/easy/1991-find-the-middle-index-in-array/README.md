# 1991. Find the Middle Index in Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-middle-index-in-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 0-indexed integer array nums, find the leftmost middleIndex (i.e., the smallest amongst
all the possible ones).

A middleIndex is an index where nums[0] + nums[1] + ... +
nums[middleIndex-1] == nums[middleIndex+1] + nums[middleIndex+2] + ... + nums[nums.length-1].

If middleIndex == 0, the left side sum is considered to be 0. Similarly, if
middleIndex == nums.length - 1, the right side sum is considered to be 0.

Return the leftmost middleIndex that satisfies the condition, or -1 if there is no such index.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1991
bun fullcheck 1991
```

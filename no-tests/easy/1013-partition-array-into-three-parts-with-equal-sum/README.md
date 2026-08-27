# 1013. Partition Array Into Three Parts With Equal Sum

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers arr, return true if we can partition the array into three
non-empty parts with equal sums.

Formally, we can partition the array if we can find indexes i + 1 < j with (arr[0] + arr[1]

- ... + arr[i] == arr[i + 1] + arr[i + 2] + ... + arr[j - 1] == arr[j] + arr[j + 1]
- ... + arr[arr.length - 1])

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1013
bun fullcheck 1013
```

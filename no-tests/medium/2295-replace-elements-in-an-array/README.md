# 2295. Replace Elements in an Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/replace-elements-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums that consists of n distinct positive integers.
Apply m operations to this array, where in the ith operation you replace the number
operations[i][0] with operations[i][1].

It is guaranteed that in the ith operation:

- operations[i][0] exists in nums.
- operations[i][1] does not exist in nums.

Return the array obtained after applying all the operations.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2295
bun fullcheck 2295
```

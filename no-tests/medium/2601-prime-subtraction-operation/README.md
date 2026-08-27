# 2601. Prime Subtraction Operation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/prime-subtraction-operation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n.

You can perform the following operation as many times as you want:

- Pick an index i that you haven’t picked before, and pick a prime p strictly less than
  nums[i], then subtract p from nums[i].

Return true if you can make nums a strictly increasing array using the above operation
and false otherwise.

A strictly increasing array is an array whose each element is strictly greater than its
preceding element.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2601
bun fullcheck 2601
```

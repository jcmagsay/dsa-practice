# 2172. Maximum AND Sum of Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-and-sum-of-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n and an integer numSlots such that
2 * numSlots >= n. There are numSlots slots numbered from 1 to numSlots.

You have to place all n integers into the slots such that each slot contains at most
two numbers. The AND sum of a given placement is the sum of the bitwise AND of every
number with its respective slot number.

- For example, the AND sum of placing the numbers [1, 3] into slot 1 and [4, 6] into
  slot 2 is equal to (1 AND 1) + (3 AND 1) + (4 AND 2) + (6 AND 2) = 1 + 1 + 0 + 2 = 4.

Return the maximum possible AND sum of nums given numSlots slots.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2172
bun fullcheck 2172
```

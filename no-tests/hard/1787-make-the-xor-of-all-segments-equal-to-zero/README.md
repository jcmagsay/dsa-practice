# 1787. Make the XOR of All Segments Equal to Zero

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums and an integer k. The XOR of a segment [left, right] where
left <= right is the XOR of all the elements with indices between left and right,
inclusive: nums[left] XOR nums[left+1] XOR ... XOR nums[right].

Return the minimum number of elements to change in the array such that the XOR of all
segments of size k is equal to zero.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1787
bun fullcheck 1787
```

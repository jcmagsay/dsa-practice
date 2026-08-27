# 2932. Maximum Strong Pair XOR I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-strong-pair-xor-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. A pair of integers x and y is called a strong pair
if it satisfies the condition:

- |x - y| <= min(x, y)

You need to select two integers from nums such that they form a strong pair and their bitwise
XOR is the maximum among all strong pairs in the array.

Return the maximum XOR value out of all possible strong pairs in the array nums.

Note that you can pick the same integer twice to form a pair.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2932
bun fullcheck 2932
```

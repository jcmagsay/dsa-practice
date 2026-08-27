# 2748. Number of Beautiful Pairs

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-beautiful-pairs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. A pair of indices i, j where
0 <= i < j < nums.length is called beautiful if the first digit of nums[i] and
the last digit of nums[j] are coprime.

Return the total number of beautiful pairs in nums.

Two integers x and y are coprime if there is no integer greater than 1 that divides
both of them. In other words, x and y are coprime if gcd(x, y) == 1, where gcd(x, y)
is the greatest common divisor of x and y.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2748
bun fullcheck 2748
```

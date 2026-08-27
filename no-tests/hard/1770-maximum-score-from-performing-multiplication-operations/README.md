# 1770. Maximum Score from Performing Multiplication Operations

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums and multipliers of size n and m respectively,
where n >= m.

You begin with a score of 0. You want to perform exactly m operations. On the ith operation
(0-indexed) you will:

- Choose one integer x from either the start or the end of the array nums.
- Add multipliers[i] * x to your score.
  - Note that multipliers[0] corresponds to the first operation, multipliers[1] to the second
    operation, and so on.
- Remove x from nums.

Return the maximum score after performing m operations.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1770
bun fullcheck 1770
```

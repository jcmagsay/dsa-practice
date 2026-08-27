# 3354. Make Array Elements Equal to Zero

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/make-array-elements-equal-to-zero/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums.

Start by selecting a starting position curr such that nums[curr] == 0, and choose a movement
direction of either left or right.

After that, you repeat the following process:

- If curr is out of the range [0, n - 1], this process ends.
- If nums[curr] == 0, move in the current direction by incrementing curr if you are moving
  right, or decrementing curr if you are moving left.
- Else if nums[curr] > 0:
  - Decrement nums[curr] by 1.
  - Reverse your movement direction (left becomes right and vice versa).
  - Take a step in your new direction.

A selection of the initial position curr and movement direction is considered valid if
every element in nums becomes 0 by the end of the process.

Return the number of possible valid selections.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3354
bun fullcheck 3354
```

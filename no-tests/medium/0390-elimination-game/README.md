# 390. Elimination Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/elimination-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a list arr of all integers in the range [1, n] sorted in a strictly increasing order.
Apply the following algorithm on arr:

- Starting from left to right, remove the first number and every other number afterward until
  you reach the end of the list.
- Repeat the previous step again, but this time from right to left, remove the rightmost number
  and every other number from the remaining numbers.
- Keep repeating the steps again, alternating left to right and right to left, until a single
  number remains.

Given the integer n, return the last number that remains in arr.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 390
bun fullcheck 390
```

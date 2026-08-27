# 2549. Count Distinct Numbers on Board

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/count-distinct-numbers-on-board/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n, that is initially placed on a board. Every day, for
109 days, you perform the following procedure:

- For each number x present on the board, find all numbers 1 <= i <= n such that x % i == 1.
- Then, place those numbers on the board.

Return the number of distinct integers present on the board after 109 days have elapsed.

Note:

- Once a number is placed on the board, it will remain on it until the end.
- % stands for the modulo operation. For example, 14 % 3 is 2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2549
bun fullcheck 2549
```

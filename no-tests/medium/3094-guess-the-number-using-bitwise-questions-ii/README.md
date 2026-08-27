# 3094. Guess the Number Using Bitwise Questions II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a number n between 0 and 230 - 1 (both inclusive) that you have to find.

There is a pre-defined API int commonBits(int num) that helps you with your mission.
But here is the challenge, every time you call this function, n changes in some way.
But keep in mind, that you have to find the initial value of n.

commonBits(int num) acts as follows:

- Calculate count which is the number of bits where both n and num have the same value
  in that position of their binary representation.
- n = n XOR num
- Return count.

Return the number n.

Note: In this world, all numbers are between 0 and 230 - 1 (both inclusive), thus for counting
common bits, we see only the first 30 bits of those numbers.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3094
bun fullcheck 3094
```

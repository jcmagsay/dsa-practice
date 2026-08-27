# 299. Bulls and Cows

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/bulls-and-cows/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are playing the Bulls and Cows game with your friend.

You write down a secret number and ask your friend to guess what the number is.
When your friend makes a guess, you provide a hint with the following info:

- The number of "bulls", which are digits in the guess that are in the correct position.
- The number of "cows", which are digits in the guess that are in your secret number but
  are located in the wrong position. Specifically, the non-bull digits in the guess that
  could be rearranged such that they become bulls.

Given the secret number secret and your friend's guess guess, return the hint for your
friend's guess.

The hint should be formatted as "xAyB", where x is the number of bulls and y is the number
of cows. Note that both secret and guess may contain duplicate digits.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 299
bun fullcheck 299
```

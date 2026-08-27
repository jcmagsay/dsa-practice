# 1652. Defuse the Bomb

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/defuse-the-bomb/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a bomb to defuse, and your time is running out! Your informer will provide you with
a circular array code of length of n and a key k.

To decrypt the code, you must replace every number. All the numbers are replaced simultaneously.

- If k > 0, replace the ith number with the sum of the next k numbers.
- If k < 0, replace the ith number with the sum of the previous k numbers.
- If k == 0, replace the ith number with 0.

As code is circular, the next element of code[n-1] is code[0], and the previous element of
code[0] is code[n-1].

Given the circular array code and an integer key k, return the decrypted code to defuse the bomb!

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1652
bun fullcheck 1652
```

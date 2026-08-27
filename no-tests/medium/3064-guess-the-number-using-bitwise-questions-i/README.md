# 3064. Guess the Number Using Bitwise Questions I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a number n that you have to find.

There is also a pre-defined API int commonSetBits(int num), which returns the number of bits
where both n and num are 1 in that position of their binary representation. In other words,
it returns the number of set bits in n & num, where & is the bitwise AND operator.

Return the number n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3064
bun fullcheck 3064
```

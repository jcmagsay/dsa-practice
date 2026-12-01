# 9. Palindrome Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/palindrome-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer `x`, return `true` if `x` is palindrome integer.

An integer is a palindrome when it reads the same backward as forward.
- For example, `121` is palindrome while `123` is not.

## Input constraints

- `-2^31 <= x <= 2^31 - 1`

## Examples and test coverage

### Lite · core behavior

- **palindrome**
  - Input: `[121]`
  - Expected: `true`
- **negative**
  - Input: `[-121]`
  - Expected: `false`
- **odd-length palindrome**
  - Input: `[12321]`
  - Expected: `true`
- **ordinary non-palindrome**
  - Input: `[123]`
  - Expected: `false`
- **two equal digits**
  - Input: `[11]`
  - Expected: `true`

### Hard · edge and outlier behavior

- **trailing zero**
  - Input: `[10]`
  - Expected: `false`
- **zero**
  - Input: `[0]`
  - Expected: `true`
- **even digits**
  - Input: `[1221]`
  - Expected: `true`
- **single digit**
  - Input: `[7]`
  - Expected: `true`
- **large non-palindrome**
  - Input: `[2147483647]`
  - Expected: `false`

### Performance · O(log |x|)

- scales with digit count (10 digits)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 9
bun hard 9
bun perf 9
bun full 9
```

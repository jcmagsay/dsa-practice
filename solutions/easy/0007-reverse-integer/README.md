# 7. Reverse Integer

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/reverse-integer/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a signed 32-bit integer x, return x with its digits reversed.
If reversing x causes the value to go outside the signed 32-bit integer
range [-2^31, 2^31 - 1], then return 0.

## Input constraints

- `-2^31 <= x <= 2^31 - 1`
- Return `0` when the reversed value overflows signed 32-bit range.

## Examples and test coverage

### Lite · core behavior

- **positive**
  - Input: `[123]`
  - Expected: `321`
- **negative**
  - Input: `[-123]`
  - Expected: `-321`
- **four positive digits**
  - Input: `[9876]`
  - Expected: `6789`
- **negative with an interior zero**
  - Input: `[-908]`
  - Expected: `-809`
- **large result still in range**
  - Input: `[1463847412]`
  - Expected: `2147483641`

### Hard · edge and outlier behavior

- **drops leading zeroes**
  - Input: `[120]`
  - Expected: `21`
- **zero**
  - Input: `[0]`
  - Expected: `0`
- **32-bit overflow**
  - Input: `[1534236469]`
  - Expected: `0`
- **negative 32-bit overflow**
  - Input: `[-1563847412]`
  - Expected: `0`
- **minimum 32-bit integer reverses out of range**
  - Input: `[-2147483648]`
  - Expected: `0`

### Performance · O(log |x|)

- scales with digit count (10 digits)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 7
bun hard 7
bun perf 7
bun full 7
```

# 8. String to Integer (atoi)

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/string-to-integer-atoi/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Implement the myAtoi(string s) function, which converts a string to a
32-bit signed integer (similar to C/C++'s atoi function).

The algorithm for myAtoi(string s) is as follows:

- Read in and ignore any leading whitespace.
- Check if the next character (if not already at the end of the string)
  is '-' or '+'. Read this character in if it is either. This determines
  if the final result is negative or positive respectively.
  Assume the result is positive if neither is present.
- Read in next the characters until the next non-digit charcter or the end
  of the input is reached. The rest of the string is ignored.
- Convert these digits into an integer (i.e. "123" -> 123, "0032" -> 32).
  If no digits were read, then the integer is 0. Change the sign as
  necessary (from step 2).
- If the integer is out of the 32-bit signed integer range [-231, 231 - 1],
  then clamp the integer so that it remains in the range. Specifically,
  integers less than -231 should be clamped to -231, and integers greater
  than 231 - 1 should be clamped to 231 - 1.
- Return the integer as the final result.

## Input constraints

- `0 <= s.length <= 200`
- Clamp results to the signed 32-bit integer range.

## Examples and test coverage

### Lite · core behavior

- **plain integer**
  - Input: `["42"]`
  - Expected: `42`
- **leading whitespace and sign**
  - Input: `["   -42"]`
  - Expected: `-42`
- **explicit positive sign**
  - Input: `["+17"]`
  - Expected: `17`
- **leading zeroes**
  - Input: `["00000123"]`
  - Expected: `123`
- **stops before decimal fraction**
  - Input: `["3.14159"]`
  - Expected: `3`

### Hard · edge and outlier behavior

- **stops at text**
  - Input: `["4193 with words"]`
  - Expected: `4193`
- **invalid prefix**
  - Input: `["words and 987"]`
  - Expected: `0`
- **clamps underflow**
  - Input: `["-91283472332"]`
  - Expected: `-2147483648`
- **only sign**
  - Input: `["+"]`
  - Expected: `0`
- **clamps overflow**
  - Input: `["21474836460"]`
  - Expected: `2147483647`

### Performance · O(n)

- parses maximum-length overflowing prefix (n = 200)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 8
bun hard 8
bun perf 8
bun full 8
```

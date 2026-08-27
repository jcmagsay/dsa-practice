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

## Examples

### Obvious cases

**plain integer**

- Input arguments: `["42"]`
- Expected: `42`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `42` yields `42` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**leading whitespace and sign**

- Input arguments: `["   -42"]`
- Expected: `-42`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `   -42` yields `-42` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**explicit positive sign**

- Input arguments: `["+17"]`
- Expected: `17`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `+17` yields `17` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**leading zeroes**

- Input arguments: `["00000123"]`
- Expected: `123`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `00000123` yields `123` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**stops before decimal fraction**

- Input arguments: `["3.14159"]`
- Expected: `3`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `3.14159` yields `3` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

### Edge and outlier cases

**stops at text**

- Input arguments: `["4193 with words"]`
- Expected: `4193`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `4193 with words` yields `4193` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**invalid prefix**

- Input arguments: `["words and 987"]`
- Expected: `0`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `words and 987` yields `0` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**clamps underflow**

- Input arguments: `["-91283472332"]`
- Expected: `-2147483648`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `-91283472332` yields `-2147483648` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**only sign**

- Input arguments: `["+"]`
- Expected: `0`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `+` yields `0` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

**clamps overflow**

- Input arguments: `["21474836460"]`
- Expected: `2147483647`

**Why this is correct:** After discarding leading whitespace, parsing the optional sign and consecutive leading digits from `21474836460` yields `2147483647` after applying the signed 32-bit clamp `[-2147483648, 2147483647]`. Parsing stops at the first non-digit.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 8
bun fullcheck 8
bun perfcheck 8
```

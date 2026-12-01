# 12. Integer to Roman

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/integer-to-roman/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Roman numerals are represented by seven different symbols: `I`, `V`, `X`,
`L`, `C`, `D` and `M`.

Symbol       Value
I            1
V            5
X            10
L            50
C            100
D            500
M            1000

For example, `2` is written as `II` in Roman numeral, just two one's
added together. `12` is written as `XII`, which is simply `X + II`.
The number `27` is written as `XXVII`, which is `XX + V + II`.

Roman numerals are usually written largest to smallest from left to right.
However, the numeral for four is not `IIII`. Instead, the number four is
written as `IV`. Because the one is before the five we subtract it making
four. The same principle applies to the number nine, which is written as
`IX`. There are six instances where subtraction is used:

- `I` can be placed before `V (5)` and `X (10)` to make 4 and 9.
- `X` can be placed before `L (50)` and `C (100)` to make 40 and 90.
- `C` can be placed before `D (500)` and `M (1000)` to make 400 and 900.

Given an integer, convert it to a roman numeral.

## Input constraints

- `1 <= num <= 3999`

## Examples and test coverage

### Lite · core behavior

- **additive**
  - Input: `[58]`
  - Expected: `"LVIII"`
- **mixed notation**
  - Input: `[1994]`
  - Expected: `"MCMXCIV"`
- **small additive number**
  - Input: `[3]`
  - Expected: `"III"`
- **ones-place subtraction**
  - Input: `[9]`
  - Expected: `"IX"`
- **current year style composition**
  - Input: `[2024]`
  - Expected: `"MMXXIV"`

### Hard · edge and outlier behavior

- **minimum**
  - Input: `[1]`
  - Expected: `"I"`
- **all subtractive pairs**
  - Input: `[944]`
  - Expected: `"CMXLIV"`
- **maximum**
  - Input: `[3999]`
  - Expected: `"MMMCMXCIX"`
- **smallest subtractive form**
  - Input: `[4]`
  - Expected: `"IV"`
- **tens-place subtractive form**
  - Input: `[40]`
  - Expected: `"XL"`

### Performance · O(1) for bounded input

- converts the maximum value repeatedly (num = 3,999)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 12
bun hard 12
bun perf 12
bun full 12
```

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

## Examples

### Obvious cases

**additive**

- Input arguments: `[58]`
- Expected: `"LVIII"`

**Why this is correct:** Applying subtractive Roman notation produces `LVIII`. Its signed terms are `50 + 5 + 1 + 1 + 1`, and their sum is `58 = 58`.

**mixed notation**

- Input arguments: `[1994]`
- Expected: `"MCMXCIV"`

**Why this is correct:** Applying subtractive Roman notation produces `MCMXCIV`. Its signed terms are `1000 + -100 + 1000 + -10 + 100 + -1 + 5`, and their sum is `1994 = 1994`.

**small additive number**

- Input arguments: `[3]`
- Expected: `"III"`

**Why this is correct:** Applying subtractive Roman notation produces `III`. Its signed terms are `1 + 1 + 1`, and their sum is `3 = 3`.

**ones-place subtraction**

- Input arguments: `[9]`
- Expected: `"IX"`

**Why this is correct:** Applying subtractive Roman notation produces `IX`. Its signed terms are `-1 + 10`, and their sum is `9 = 9`.

**current year style composition**

- Input arguments: `[2024]`
- Expected: `"MMXXIV"`

**Why this is correct:** Applying subtractive Roman notation produces `MMXXIV`. Its signed terms are `1000 + 1000 + 10 + 10 + -1 + 5`, and their sum is `2024 = 2024`.

### Edge and outlier cases

**minimum**

- Input arguments: `[1]`
- Expected: `"I"`

**Why this is correct:** Applying subtractive Roman notation produces `I`. Its signed terms are `1`, and their sum is `1 = 1`.

**all subtractive pairs**

- Input arguments: `[944]`
- Expected: `"CMXLIV"`

**Why this is correct:** Applying subtractive Roman notation produces `CMXLIV`. Its signed terms are `-100 + 1000 + -10 + 50 + -1 + 5`, and their sum is `944 = 944`.

**maximum**

- Input arguments: `[3999]`
- Expected: `"MMMCMXCIX"`

**Why this is correct:** Applying subtractive Roman notation produces `MMMCMXCIX`. Its signed terms are `1000 + 1000 + 1000 + -100 + 1000 + -10 + 100 + -1 + 10`, and their sum is `3999 = 3999`.

**smallest subtractive form**

- Input arguments: `[4]`
- Expected: `"IV"`

**Why this is correct:** Applying subtractive Roman notation produces `IV`. Its signed terms are `-1 + 5`, and their sum is `4 = 4`.

**tens-place subtractive form**

- Input arguments: `[40]`
- Expected: `"XL"`

**Why this is correct:** Applying subtractive Roman notation produces `XL`. Its signed terms are `-10 + 50`, and their sum is `40 = 40`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 12
bun fullcheck 12
bun perfcheck 12
```

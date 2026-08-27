# 13. Roman to Integer

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/roman-to-integer/)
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

Given a roman numeral, convert it to an integer.

## Input constraints

- `1 <= s.length <= 15`
- `s` is a valid Roman numeral in `[1, 3999]`.

## Examples

### Obvious cases

**additive**

- Input arguments: `["III"]`
- Expected: `3`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `1 + 1 + 1`. Their sum is `3 = 3`.

**subtractive**

- Input arguments: `["MCMXCIV"]`
- Expected: `1994`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `1000 + -100 + 1000 + -10 + 100 + -1 + 5`. Their sum is `1994 = 1994`.

**mixed additive symbols**

- Input arguments: `["LVIII"]`
- Expected: `58`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `50 + 5 + 1 + 1 + 1`. Their sum is `58 = 58`.

**ones-place subtraction**

- Input arguments: `["IX"]`
- Expected: `9`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `-1 + 10`. Their sum is `9 = 9`.

**descending symbols**

- Input arguments: `["DCXXI"]`
- Expected: `621`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `500 + 100 + 10 + 10 + 1`. Their sum is `621 = 621`.

### Edge and outlier cases

**single symbol**

- Input arguments: `["I"]`
- Expected: `1`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `1`. Their sum is `1 = 1`.

**multiple subtractive pairs**

- Input arguments: `["XLIX"]`
- Expected: `49`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `-10 + 50 + -1 + 10`. Their sum is `49 = 49`.

**maximum**

- Input arguments: `["MMMCMXCIX"]`
- Expected: `3999`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `1000 + 1000 + 1000 + -100 + 1000 + -10 + 100 + -1 + 10`. Their sum is `3999 = 3999`.

**smallest subtractive pair**

- Input arguments: `["IV"]`
- Expected: `4`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `-1 + 5`. Their sum is `4 = 4`.

**hundreds-place subtractive pair**

- Input arguments: `["CD"]`
- Expected: `400`

**Why this is correct:** Reading a symbol as negative only when a larger symbol follows gives terms `-100 + 500`. Their sum is `400 = 400`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 13
bun fullcheck 13
bun perfcheck 13
```

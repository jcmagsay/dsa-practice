# 6. ZigZag Conversion

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/zigzag-conversion/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The string `"PAYPALISHIRING"` is written in a zigzag pattern on a given
number of rows like this: (you may want to display this pattern in a
fixed font for better legibility)

> P   A   H   N
> A P L S I I G
> Y   I   R

And then read line by line: `"PAHNAPLSIIGYIR"`

## Input constraints

- `1 <= s.length <= 1000`
- `1 <= numRows <= 1000`

## Examples and test coverage

### Lite · core behavior

- **three rows**
  - Input: `["PAYPALISHIRING",3]`
  - Expected: `"PAHNAPLSIIGYIR"`
- **two-row cycle**
  - Input: `["ABCDEFG",2]`
  - Expected: `"ACEGBDF"`
- **three-row short alphabet**
  - Input: `["ABCDEFG",3]`
  - Expected: `"AEBDFCG"`
- **four-row short alphabet**
  - Input: `["ABCDEFG",4]`
  - Expected: `"AGBFCED"`
- **two rows with odd length**
  - Input: `["HELLO",2]`
  - Expected: `"HLOEL"`

### Hard · edge and outlier behavior

- **four rows**
  - Input: `["PAYPALISHIRING",4]`
  - Expected: `"PINALSIGYAHRPI"`
- **one row**
  - Input: `["ABCDE",1]`
  - Expected: `"ABCDE"`
- **more rows than characters**
  - Input: `["AB",5]`
  - Expected: `"AB"`
- **rows equal character count**
  - Input: `["ABC",3]`
  - Expected: `"ABC"`
- **maximum rows with one character**
  - Input: `["Z",1000]`
  - Expected: `"Z"`

### Performance · O(n)

- converts maximum-length text (n = 1,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 6
bun hard 6
bun perf 6
bun full 6
```

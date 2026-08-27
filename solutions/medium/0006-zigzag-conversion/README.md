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

## Examples

### Obvious cases

**three rows**

- Input arguments: `["PAYPALISHIRING",3]`
- Expected: `"PAHNAPLSIIGYIR"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["PAHN","APLSIIG","YIR"]`. Reading those rows in order gives `PAHNAPLSIIGYIR = PAHNAPLSIIGYIR`.

**two-row cycle**

- Input arguments: `["ABCDEFG",2]`
- Expected: `"ACEGBDF"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["ACEG","BDF"]`. Reading those rows in order gives `ACEGBDF = ACEGBDF`.

**three-row short alphabet**

- Input arguments: `["ABCDEFG",3]`
- Expected: `"AEBDFCG"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["AE","BDF","CG"]`. Reading those rows in order gives `AEBDFCG = AEBDFCG`.

**four-row short alphabet**

- Input arguments: `["ABCDEFG",4]`
- Expected: `"AGBFCED"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["AG","BF","CE","D"]`. Reading those rows in order gives `AGBFCED = AGBFCED`.

**two rows with odd length**

- Input arguments: `["HELLO",2]`
- Expected: `"HLOEL"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["HLO","EL"]`. Reading those rows in order gives `HLOEL = HLOEL`.

### Edge and outlier cases

**four rows**

- Input arguments: `["PAYPALISHIRING",4]`
- Expected: `"PINALSIGYAHRPI"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["PIN","ALSIG","YAHR","PI"]`. Reading those rows in order gives `PINALSIGYAHRPI = PINALSIGYAHRPI`.

**one row**

- Input arguments: `["ABCDE",1]`
- Expected: `"ABCDE"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["A"]`. Reading those rows in order gives `A = ABCDE`.

**more rows than characters**

- Input arguments: `["AB",5]`
- Expected: `"AB"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["A","B","","",""]`. Reading those rows in order gives `AB = AB`.

**rows equal character count**

- Input arguments: `["ABC",3]`
- Expected: `"ABC"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["A","B","C"]`. Reading those rows in order gives `ABC = ABC`.

**maximum rows with one character**

- Input arguments: `["Z",1000]`
- Expected: `"Z"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["Z","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""]`. Reading those rows in order gives `Z = Z`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 6
bun fullcheck 6
bun perfcheck 6
```

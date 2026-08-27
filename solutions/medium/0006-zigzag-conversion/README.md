# 6. ZigZag Conversion

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/zigzag-conversion/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The string `"PAYPALISHIRING"` is written in a zigzag pattern on a given
number of rows like this: (you may want to display this pattern in a
fixed font for better legibility)

> P A H N
> A P L S I I G
> Y I R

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

### Edge and outlier cases

**four rows**

- Input arguments: `["PAYPALISHIRING",4]`
- Expected: `"PINALSIGYAHRPI"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["PIN","ALSIG","YAHR","PI"]`. Reading those rows in order gives `PINALSIGYAHRPI = PINALSIGYAHRPI`.

**one row**

- Input arguments: `["A",1]`
- Expected: `"A"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["A"]`. Reading those rows in order gives `A = A`.

**more rows than characters**

- Input arguments: `["AB",5]`
- Expected: `"AB"`

**Why this is correct:** Writing characters down and diagonally up produces rows `["A","B","","",""]`. Reading those rows in order gives `AB = AB`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 6
bun fullcheck 6
```

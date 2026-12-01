# 5. Longest Palindromic Substring

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string `s`, return the longest palindromic substring in `s`.

## Input constraints

- `1 <= s.length <= 1000`
- `s` contains digits and English letters.

## Examples and test coverage

### Lite · core behavior

- **even palindrome**
  - Input: `["cbbd"]`
  - Expected: `"bb"`
- **whole string**
  - Input: `["racecar"]`
  - Expected: `"racecar"`
- **odd palindrome inside a word**
  - Input: `["banana"]`
  - Expected: `"anana"`
- **palindrome at the beginning**
  - Input: `["abcbaq"]`
  - Expected: `"abcba"`
- **even whole-string palindrome**
  - Input: `["abccba"]`
  - Expected: `"abccba"`

### Hard · edge and outlier behavior

- **single character**
  - Input: `["a"]`
  - Expected: `"a"`
- **palindrome at end**
  - Input: `["xyzzy"]`
  - Expected: `"yzzy"`
- **repeated characters**
  - Input: `["aaaa"]`
  - Expected: `"aaaa"`
- **two equal characters**
  - Input: `["aa"]`
  - Expected: `"aa"`
- **long palindrome followed by noise**
  - Input: `["levelxyz"]`
  - Expected: `"level"`

### Performance · O(n²)

- expands through a maximum-length palindrome (n = 1,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 5
bun hard 5
bun perf 5
bun full 5
```

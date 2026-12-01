# 3. Longest Substring Without Repeating Characters

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string `s`, find the length of the longest substring without repeating characters.

## Input constraints

- `0 <= s.length <= 5 * 10^4`
- `s` may contain letters, digits, symbols, and spaces.

## Examples and test coverage

### Lite · core behavior

- **repeating sequence**
  - Input: `["abcabcbb"]`
  - Expected: `3`
- **all same**
  - Input: `["bbbbb"]`
  - Expected: `1`
- **repeat after a new run begins**
  - Input: `["pwwkew"]`
  - Expected: `3`
- **overlapping repeat**
  - Input: `["dvdf"]`
  - Expected: `3`
- **long unique suffix**
  - Input: `["anviaj"]`
  - Expected: `5`

### Hard · edge and outlier behavior

- **empty**
  - Input: `[""]`
  - Expected: `0`
- **repeat moves left boundary**
  - Input: `["abba"]`
  - Expected: `2`
- **spaces are characters**
  - Input: `["a b c a"]`
  - Expected: `3`
- **single character**
  - Input: `["x"]`
  - Expected: `1`
- **delayed left-boundary movement**
  - Input: `["tmmzuxt"]`
  - Expected: `5`

### Performance · O(n)

- handles maximum-length repeated alphabet (n = 50,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 3
bun hard 3
bun perf 3
bun full 3
```

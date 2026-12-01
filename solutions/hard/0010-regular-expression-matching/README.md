# 10. Regular Expression Matching

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/regular-expression-matching/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an input string s and a pattern p, implement regular expression
matching with support for '.' and '*' where:

'.' Matches any single character.
'*' Matches zero or more of the preceding element.

The matching should cover the entire input string (not partial).

## Input constraints

- `1 <= s.length <= 20`
- `1 <= p.length <= 30`
- Pattern operators are limited to `.` and `*`.

## Examples and test coverage

### Lite · core behavior

- **literal mismatch**
  - Input: `["aa","a"]`
  - Expected: `false`
- **star repeats**
  - Input: `["aa","a*"]`
  - Expected: `true`
- **literal match**
  - Input: `["abc","abc"]`
  - Expected: `true`
- **dot matches one character**
  - Input: `["abc","a.c"]`
  - Expected: `true`
- **star skips preceding element**
  - Input: `["b","a*b"]`
  - Expected: `true`

### Hard · edge and outlier behavior

- **dot star**
  - Input: `["ab",".*"]`
  - Expected: `true`
- **combined groups**
  - Input: `["aab","c*a*b"]`
  - Expected: `true`
- **must match whole string**
  - Input: `["mississippi","mis*is*p*."]`
  - Expected: `false`
- **star matches zero**
  - Input: `["","a*"]`
  - Expected: `true`
- **multiple stars choose different counts**
  - Input: `["aaa","ab*a*c*a"]`
  - Expected: `true`

### Performance · O(|s| × |p|)

- avoids exponential star backtracking (|s| = 20, |p| = 60)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 10
bun hard 10
bun perf 10
bun full 10
```

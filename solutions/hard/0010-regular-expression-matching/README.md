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

## Examples

### Obvious cases

**literal mismatch**

- Input arguments: `["aa","a"]`
- Expected: `false`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `aa` match the first `j` characters of `a`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(2,1) = false`; matching is against the entire string, not a substring.

**star repeats**

- Input arguments: `["aa","a*"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `aa` match the first `j` characters of `a*`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(2,2) = true`; matching is against the entire string, not a substring.

**literal match**

- Input arguments: `["abc","abc"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `abc` match the first `j` characters of `abc`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(3,3) = true`; matching is against the entire string, not a substring.

**dot matches one character**

- Input arguments: `["abc","a.c"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `abc` match the first `j` characters of `a.c`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(3,3) = true`; matching is against the entire string, not a substring.

**star skips preceding element**

- Input arguments: `["b","a*b"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `b` match the first `j` characters of `a*b`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(1,3) = true`; matching is against the entire string, not a substring.

### Edge and outlier cases

**dot star**

- Input arguments: `["ab",".*"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `ab` match the first `j` characters of `.*`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(2,2) = true`; matching is against the entire string, not a substring.

**combined groups**

- Input arguments: `["aab","c*a*b"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `aab` match the first `j` characters of `c*a*b`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(3,5) = true`; matching is against the entire string, not a substring.

**must match whole string**

- Input arguments: `["mississippi","mis*is*p*."]`
- Expected: `false`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `mississippi` match the first `j` characters of `mis*is*p*.`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(11,10) = false`; matching is against the entire string, not a substring.

**star matches zero**

- Input arguments: `["","a*"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `` match the first `j` characters of `a*`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(0,2) = true`; matching is against the entire string, not a substring.

**multiple stars choose different counts**

- Input arguments: `["aaa","ab*a*c*a"]`
- Expected: `true`

**Why this is correct:** Let `M(i,j)` mean the first `i` characters of `aaa` match the first `j` characters of `ab*a*c*a`. Using `.` as any one character and `x*` as zero or more `x` characters, the recurrence evaluates `M(3,8) = true`; matching is against the entire string, not a substring.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 10
bun fullcheck 10
bun perfcheck 10
```

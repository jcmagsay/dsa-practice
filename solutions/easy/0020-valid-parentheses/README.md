# 20. Valid Parentheses

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/valid-parentheses/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string s containing just the characters '(', ')', '{', '}',
'[' and ']', determine if the input string is valid.

An input string is valid if:
- Open brackets must be closed by the same type of brackets.
- Open brackets must be closed in the correct order.

## Input constraints

- `1 <= s.length <= 10^4`
- `s` contains only `()[]{}`.

## Examples and test coverage

### Lite · core behavior

- **nested pairs**
  - Input: `["([]){}"]`
  - Expected: `true`
- **crossing pairs**
  - Input: `["([)]"]`
  - Expected: `false`
- **adjacent pairs**
  - Input: `["()[]{}"]`
  - Expected: `true`
- **mixed nested pair**
  - Input: `["{[]}"]`
  - Expected: `true`
- **repeated nesting**
  - Input: `["((()))"]`
  - Expected: `true`

### Hard · edge and outlier behavior

- **empty**
  - Input: `[""]`
  - Expected: `true`
- **unmatched closer**
  - Input: `["]"]`
  - Expected: `false`
- **unmatched opener**
  - Input: `["(("]`
  - Expected: `false`
- **odd-length partial nesting**
  - Input: `["(()"]`
  - Expected: `false`
- **correct symbols close in wrong order**
  - Input: `["{[}]"]`
  - Expected: `false`

### Performance · O(n)

- scans maximum-length nesting (n = 10,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 20
bun hard 20
bun perf 20
bun full 20
```

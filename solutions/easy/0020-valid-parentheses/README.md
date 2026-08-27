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

## Examples

### Obvious cases

**nested pairs**

- Input arguments: `["([]){}"]`
- Expected: `true`

**Why this is correct:** Scanning `([]){}` with a stack, each closing bracket must remove its matching most-recent opener. The scan finishes with no mismatch and an empty stack, so the result is `true`.

**crossing pairs**

- Input arguments: `["([)]"]`
- Expected: `false`

**Why this is correct:** Scanning `([)]` with a stack, each closing bracket must remove its matching most-recent opener. The scan encounters a mismatch or leaves an opener unmatched, so the result is `false`.

**adjacent pairs**

- Input arguments: `["()[]{}"]`
- Expected: `true`

**Why this is correct:** Scanning `()[]{}` with a stack, each closing bracket must remove its matching most-recent opener. The scan finishes with no mismatch and an empty stack, so the result is `true`.

**mixed nested pair**

- Input arguments: `["{[]}"]`
- Expected: `true`

**Why this is correct:** Scanning `{[]}` with a stack, each closing bracket must remove its matching most-recent opener. The scan finishes with no mismatch and an empty stack, so the result is `true`.

**repeated nesting**

- Input arguments: `["((()))"]`
- Expected: `true`

**Why this is correct:** Scanning `((()))` with a stack, each closing bracket must remove its matching most-recent opener. The scan finishes with no mismatch and an empty stack, so the result is `true`.

### Edge and outlier cases

**empty**

- Input arguments: `[""]`
- Expected: `true`

**Why this is correct:** Scanning `` with a stack, each closing bracket must remove its matching most-recent opener. The scan finishes with no mismatch and an empty stack, so the result is `true`.

**unmatched closer**

- Input arguments: `["]"]`
- Expected: `false`

**Why this is correct:** Scanning `]` with a stack, each closing bracket must remove its matching most-recent opener. The scan encounters a mismatch or leaves an opener unmatched, so the result is `false`.

**unmatched opener**

- Input arguments: `["(("]`
- Expected: `false`

**Why this is correct:** Scanning `((` with a stack, each closing bracket must remove its matching most-recent opener. The scan encounters a mismatch or leaves an opener unmatched, so the result is `false`.

**odd-length partial nesting**

- Input arguments: `["(()"]`
- Expected: `false`

**Why this is correct:** Scanning `(()` with a stack, each closing bracket must remove its matching most-recent opener. The scan encounters a mismatch or leaves an opener unmatched, so the result is `false`.

**correct symbols close in wrong order**

- Input arguments: `["{[}]"]`
- Expected: `false`

**Why this is correct:** Scanning `{[}]` with a stack, each closing bracket must remove its matching most-recent opener. The scan encounters a mismatch or leaves an opener unmatched, so the result is `false`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 20
bun fullcheck 20
bun perfcheck 20
```

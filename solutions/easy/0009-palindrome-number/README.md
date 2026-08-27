# 9. Palindrome Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/palindrome-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer `x`, return `true` if `x` is palindrome integer.

An integer is a palindrome when it reads the same backward as forward.
- For example, `121` is palindrome while `123` is not.

## Input constraints

- `-2^31 <= x <= 2^31 - 1`

## Examples

### Obvious cases

**palindrome**

- Input arguments: `[121]`
- Expected: `true`

**Why this is correct:** The decimal text is `121`; reversed it is `121`. These are equal, so the palindrome predicate is `true`.

**negative**

- Input arguments: `[-121]`
- Expected: `false`

**Why this is correct:** The decimal text is `-121`; reversed it is `121-`. These are not equal, so the palindrome predicate is `false`.

**odd-length palindrome**

- Input arguments: `[12321]`
- Expected: `true`

**Why this is correct:** The decimal text is `12321`; reversed it is `12321`. These are equal, so the palindrome predicate is `true`.

**ordinary non-palindrome**

- Input arguments: `[123]`
- Expected: `false`

**Why this is correct:** The decimal text is `123`; reversed it is `321`. These are not equal, so the palindrome predicate is `false`.

**two equal digits**

- Input arguments: `[11]`
- Expected: `true`

**Why this is correct:** The decimal text is `11`; reversed it is `11`. These are equal, so the palindrome predicate is `true`.

### Edge and outlier cases

**trailing zero**

- Input arguments: `[10]`
- Expected: `false`

**Why this is correct:** The decimal text is `10`; reversed it is `01`. These are not equal, so the palindrome predicate is `false`.

**zero**

- Input arguments: `[0]`
- Expected: `true`

**Why this is correct:** The decimal text is `0`; reversed it is `0`. These are equal, so the palindrome predicate is `true`.

**even digits**

- Input arguments: `[1221]`
- Expected: `true`

**Why this is correct:** The decimal text is `1221`; reversed it is `1221`. These are equal, so the palindrome predicate is `true`.

**single digit**

- Input arguments: `[7]`
- Expected: `true`

**Why this is correct:** The decimal text is `7`; reversed it is `7`. These are equal, so the palindrome predicate is `true`.

**large non-palindrome**

- Input arguments: `[2147483647]`
- Expected: `false`

**Why this is correct:** The decimal text is `2147483647`; reversed it is `7463847412`. These are not equal, so the palindrome predicate is `false`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 9
bun fullcheck 9
bun perfcheck 9
```

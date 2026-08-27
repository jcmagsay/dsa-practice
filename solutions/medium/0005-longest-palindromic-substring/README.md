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

## Examples

### Obvious cases

**even palindrome**

- Input arguments: `["cbbd"]`
- Expected: `"bb"`

**Why this is correct:** The substring `bb` reads the same forward and backward because `reverse(bb) = bb`. Checking every longer substring of `cbbd` finds none that is also a palindrome.

**whole string**

- Input arguments: `["racecar"]`
- Expected: `"racecar"`

**Why this is correct:** The substring `racecar` reads the same forward and backward because `reverse(racecar) = racecar`. Checking every longer substring of `racecar` finds none that is also a palindrome.

### Edge and outlier cases

**single character**

- Input arguments: `["a"]`
- Expected: `"a"`

**Why this is correct:** The substring `a` reads the same forward and backward because `reverse(a) = a`. Checking every longer substring of `a` finds none that is also a palindrome.

**palindrome at end**

- Input arguments: `["xyzzy"]`
- Expected: `"yzzy"`

**Why this is correct:** The substring `yzzy` reads the same forward and backward because `reverse(yzzy) = yzzy`. Checking every longer substring of `xyzzy` finds none that is also a palindrome.

**repeated characters**

- Input arguments: `["aaaa"]`
- Expected: `"aaaa"`

**Why this is correct:** The substring `aaaa` reads the same forward and backward because `reverse(aaaa) = aaaa`. Checking every longer substring of `aaaa` finds none that is also a palindrome.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 5
bun fullcheck 5
```

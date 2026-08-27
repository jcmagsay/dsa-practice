# 1888. Minimum Number of Flips to Make the Binary String Alternating

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string s. You are allowed to perform two types of operations on the
string in any sequence:

- Type-1: Remove the character at the start of the string s and append it to the end of
  the string.
- Type-2: Pick any character in s and flip its value, i.e., if its value is '0' it becomes
  '1' and vice-versa.

Return the minimum number of type-2 operations you need to perform such that s becomes
alternating.

The string is called alternating if no two adjacent characters are equal.

For example, the strings "010" and "1010" are alternating, while the string "0100" is not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1888
bun fullcheck 1888
```

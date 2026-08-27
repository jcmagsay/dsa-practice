# 1616. Split Two Strings to Make Palindrome

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/split-two-strings-to-make-palindrome/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings a and b of the same length. Choose an index and split both strings at
the same index, splitting a into two strings: aprefix and asuffix where a = aprefix + asuffix,
and splitting b into two strings: bprefix and bsuffix where b = bprefix + bsuffix. Check if
aprefix + bsuffix or bprefix + asuffix forms a palindrome.

When you split a string s into sprefix and ssuffix, either ssuffix or sprefix is allowed to be
empty. For example, if s = "abc", then "" + "abc", "a" + "bc", "ab" + "c" , and "abc" + "" are
valid splits.

Return true if it is possible to form a palindrome string, otherwise return false.

Notice that x + y denotes the concatenation of strings x and y.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1616
bun fullcheck 1616
```

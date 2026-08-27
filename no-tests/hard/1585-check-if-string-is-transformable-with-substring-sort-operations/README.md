# 1585. Check If String Is Transformable With Substring Sort Operations

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings s and t, transform string s into string t using the following operation any
number of times:

- Choose a non-empty substring in s and sort it in place so the characters are in ascending
  order.
  - For example, applying the operation on the underlined substring in "14234" results
    in "12344".

Return true if it is possible to transform s into t. Otherwise, return false.

A substring is a contiguous sequence of characters within a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1585
bun fullcheck 1585
```

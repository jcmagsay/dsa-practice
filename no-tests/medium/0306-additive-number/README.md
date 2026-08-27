# 306. Additive Number

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/additive-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An additive number is a string whose digits can form an additive sequence.

A valid additive sequence should contain at least three numbers. Except for the first two
numbers, each subsequent number in the sequence must be the sum of the preceding two.

Given a string containing only digits, return true if it is an additive number or false
otherwise.

Note: Numbers in the additive sequence cannot have leading zeros, so sequence 1, 2, 03 or
1, 02, 3 is invalid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 306
bun fullcheck 306
```

# 1663. Smallest String With A Given Numeric Value

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The numeric value of a lowercase character is defined as its position (1-indexed) in the
alphabet, so the numeric value of a is 1, the numeric value of b is 2, the numeric value
of c is 3, and so on.

The numeric value of a string consisting of lowercase characters is defined as the sum of
its characters' numeric values. For example, the numeric value of the string "abe" is equal
to 1 + 2 + 5 = 8.

You are given two integers n and k. Return the lexicographically smallest string with length
equal to n and numeric value equal to k.

Note that a string x is lexicographically smaller than string y if x comes before y in
dictionary order, that is, either x is a prefix of y, or if i is the first position
such that x[i] != y[i], then x[i] comes before y[i] in alphabetic order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1663
bun fullcheck 1663
```

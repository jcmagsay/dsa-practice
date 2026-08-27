# 972. Equal Rational Numbers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/equal-rational-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings s and t, each of which represents a non-negative rational number, return true
if and only if they represent the same number. The strings may use parentheses to denote the
repeating part of the rational number.

A rational number can be represented using up to three parts: <IntegerPart>, <NonRepeatingPart>,
and a <RepeatingPart>. The number will be represented in one of the following three ways:

- <IntegerPart>
  - For example, 12, 0, and 123.
- <IntegerPart><.><NonRepeatingPart>
  - For example, 0.5, 1., 2.12, and 123.0001.
- <IntegerPart><.><NonRepeatingPart><(><RepeatingPart><)>
  - For example, 0.1(6), 1.(9), 123.00(1212).

The repeating portion of a decimal expansion is conventionally denoted within a pair of round
brackets. For example:

- 1/6 = 0.16666666... = 0.1(6) = 0.1666(6) = 0.166(66).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 972
bun fullcheck 972
```

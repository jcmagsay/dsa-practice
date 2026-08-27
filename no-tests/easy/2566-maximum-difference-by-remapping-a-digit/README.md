# 2566. Maximum Difference by Remapping a Digit

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer num. You know that Bob will sneakily remap one of the 10 possible
digits (0 to 9) to another digit.

Return the difference between the maximum and minimum values Bob can make by remapping
exactly one digit in num.

Notes:

- When Bob remaps a digit d1 to another digit d2, Bob replaces all occurrences of d1 in
  num with d2.
- Bob can remap a digit to itself, in which case num does not change.
- Bob can remap different digits for obtaining minimum and maximum values respectively.
- The resulting number after remapping can contain leading zeroes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2566
bun fullcheck 2566
```

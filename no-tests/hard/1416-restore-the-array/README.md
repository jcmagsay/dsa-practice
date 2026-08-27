# 1416. Restore The Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/restore-the-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A program was supposed to print an array of integers. The program forgot to print whitespaces
and the array is printed as a string of digits s and all we know is that all integers in the
array were in the range [1, k] and there are no leading zeros in the array.

Given the string s and the integer k, return the number of the possible arrays that can be
printed as s using the mentioned program. Since the answer may be very large, return it modulo
109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1416
bun fullcheck 1416
```

# 2729. Check if The Number is Fascinating

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-the-number-is-fascinating/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n that consists of exactly 3 digits.

We call the number n fascinating if, after the following modification, the resulting number
contains all the digits from 1 to 9 exactly once and does not contain any 0's:

- Concatenate n with the numbers 2 * n and 3 * n.

Return true if n is fascinating, or false otherwise.

Concatenating two numbers means joining them together. For example, the concatenation of 121
and 371 is 121371.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2729
bun fullcheck 2729
```

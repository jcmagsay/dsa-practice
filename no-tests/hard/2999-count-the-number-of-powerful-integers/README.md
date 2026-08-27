# 2999. Count the Number of Powerful Integers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-powerful-integers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given three integers start, finish, and limit. You are also given a 0-indexed string
s representing a positive integer.

A positive integer x is called powerful if it ends with s (in other words, s is a suffix of x)
and each digit in x is at most limit.

Return the total number of powerful integers in the range [start..finish].

A string x is a suffix of a string y if and only if x is a substring of y that starts from
some index (including 0) in y and extends to the index y.length - 1. For example, 25 is a
suffix of 5125 whereas 512 is not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2999
bun fullcheck 2999
```

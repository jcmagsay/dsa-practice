# 2269. Find the K-Beauty of a Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-k-beauty-of-a-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The k-beauty of an integer num is defined as the number of substrings of num when it is
read as a string that meet the following conditions:

- It has a length of k.
- It is a divisor of num.

Given integers num and k, return the k-beauty of num.

Note:

- Leading zeros are allowed.
- 0 is not a divisor of any value.

A substring is a contiguous sequence of characters in a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2269
bun fullcheck 2269
```

# 2450. Number of Distinct Binary Strings After Applying Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string s and a positive integer k.

You can apply the following operation on the string any number of times:

- Choose any substring of size k from s and flip all its characters, that is, turn all 1's
  into 0's, and all 0's into 1's.
- Return the number of distinct strings you can obtain. Since the answer may be too large,
  return it modulo 109 + 7.

Note that:

- A binary string is a string that consists only of the characters 0 and 1.
- A substring is a contiguous part of a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2450
bun fullcheck 2450
```

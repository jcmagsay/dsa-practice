# 1946. Largest Number After Mutating Substring

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/largest-number-after-mutating-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string num, which represents a large integer. You are also given a 0-indexed
integer array change of length 10 that maps each digit 0-9 to another digit. More formally,
digit d maps to digit change[d].

You may choose to mutate a single substring of num. To mutate a substring, replace each digit
num[i] with the digit it maps to in change (i.e. replace num[i] with change[num[i]]).

Return a string representing the largest possible integer after mutating (or choosing not to)
a single substring of num.

A substring is a contiguous sequence of characters within the string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1946
bun fullcheck 1946
```

# 2433. Find The Original Array of Prefix Xor

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array pref of size n. Find and return the array arr of size
n that satisfies:

- pref[i] = arr[0] ^ arr[1] ^ ... ^ arr[i].

Note that ^ denotes the bitwise-xor operation.

It can be proven that the answer is unique.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2433
bun fullcheck 2433
```

# 868. Binary Gap

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/binary-gap/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer n, find and return the longest distance between any two adjacent 1's
in the binary representation of n. If there are no two adjacent 1's, return 0.

Two 1's are adjacent if there are only 0's separating them (possibly no 0's). The distance
between two 1's is the absolute difference between their bit positions. For example, the two
1's in "1001" have a distance of 3.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 868
bun fullcheck 868
```

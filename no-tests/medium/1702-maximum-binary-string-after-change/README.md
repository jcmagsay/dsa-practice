# 1702. Maximum Binary String After Change

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-binary-string-after-change/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary string binary consisting of only 0's or 1's. You can apply each of
the following operations any number of times:

- Operation 1: If the number contains the substring "00", you can replace it with "10".
  - For example, "00010" -> "10010"
- Operation 2: If the number contains the substring "10", you can replace it with "01".
  - For example, "00010" -> "00001"

Return the maximum binary string you can obtain after any number of operations. Binary
string x is greater than binary string y if x's decimal representation is greater than
y's decimal representation.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1702
bun fullcheck 1702
```

# 1737. Change Minimum Characters to Satisfy One of Three Conditions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings a and b that consist of lowercase letters. In one operation, you can
change any character in a or b to any lowercase letter.

Your goal is to satisfy one of the following three conditions:

- Every letter in a is strictly less than every letter in b in the alphabet.
- Every letter in b is strictly less than every letter in a in the alphabet.
- Both a and b consist of only one distinct letter.

Return the minimum number of operations needed to achieve your goal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1737
bun fullcheck 1737
```

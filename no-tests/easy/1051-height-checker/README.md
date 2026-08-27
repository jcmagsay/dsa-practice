# 1051. Height Checker

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/height-checker/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A school is trying to take an annual photo of all the students. The students are asked
to stand in a single file line in non-decreasing order by height. Let this ordering be
represented by the integer array expected where expected[i] is the expected height of
the ith student in line.

You are given an integer array heights representing the current order that the students
are standing in. Each heights[i] is the height of the ith student in line (0-indexed).

Return the number of indices where heights[i] != expected[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1051
bun fullcheck 1051
```
